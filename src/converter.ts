/**
 * JSON to TypeScript Converter
 * Converts JSON objects to TypeScript interfaces/type aliases
 */

export interface ConverterOptions {
    interfacePrefix: string;
    interfaceSuffix: string;
    useTypeAlias: boolean;
    optionalProperties: boolean;
    readonlyProperties: boolean;
    sortKeys: boolean;
    generateConstructors: boolean;
    useNullishCoalescing: boolean;
    indentSize: number;
    maxDepth: number;
}

export interface TypeInfo {
    name: string;
    type: string;
    isArray: boolean;
    isOptional: boolean;
    isNullable: boolean;
}

interface InterfaceDefinition {
    name: string;
    properties: PropertyDefinition[];
    extends?: string[];
}

interface PropertyDefinition {
    name: string;
    type: string;
    optional: boolean;
    readonly: boolean;
    description?: string;
}

type JSONValue = string | number | boolean | null | JSONObject | JSONArray;
interface JSONObject { [key: string]: JSONValue; }
interface JSONArray extends Array<JSONValue> {}

export class JSONToTSConverter {
    private options: ConverterOptions;
    private interfaces: Map<string, InterfaceDefinition> = new Map();
    private nameCounter: Map<string, number> = new Map();
    private currentDepth: number = 0;

    constructor(options: Partial<ConverterOptions> = {}) {
        this.options = {
            interfacePrefix: options.interfacePrefix ?? '',
            interfaceSuffix: options.interfaceSuffix ?? '',
            useTypeAlias: options.useTypeAlias ?? false,
            optionalProperties: options.optionalProperties ?? true,
            readonlyProperties: options.readonlyProperties ?? false,
            sortKeys: options.sortKeys ?? true,
            generateConstructors: options.generateConstructors ?? false,
            useNullishCoalescing: options.useNullishCoalescing ?? true,
            indentSize: options.indentSize ?? 2,
            maxDepth: options.maxDepth ?? 10,
        };
    }

    updateOptions(options: Partial<ConverterOptions>) {
        this.options = { ...this.options, ...options };
    }

    convert(json: string | object, rootName: string = 'Root'): string {
        this.interfaces.clear();
        this.nameCounter.clear();
        this.currentDepth = 0;

        const parsed = typeof json === 'string' ? JSON.parse(json) : json;
        const rootInterfaceName = this.sanitizeName(rootName);

        this.inferType(parsed, rootInterfaceName, 0);

        return this.generateOutput(rootInterfaceName);
    }

    private inferType(value: JSONValue, suggestedName: string, depth: number): string {
        if (depth > this.options.maxDepth) {
            return 'any';
        }

        this.currentDepth = Math.max(this.currentDepth, depth);

        if (value === null) {
            return 'null';
        }

        switch (typeof value) {
            case 'string':
                return this.inferStringType(value);
            case 'number':
                return Number.isInteger(value) ? 'number' : 'number';
            case 'boolean':
                return 'boolean';
            case 'object':
                if (Array.isArray(value)) {
                    return this.inferArrayType(value, suggestedName, depth);
                } else {
                    return this.inferObjectType(value, suggestedName, depth);
                }
            default:
                return 'any';
        }
    }

    private inferStringType(value: string): string {
        // Check for common formats
        if (this.isISODate(value)) return 'Date';
        if (this.isUUID(value)) return 'string'; // Could be branded type
        if (this.isEmail(value)) return 'string';
        if (this.isURL(value)) return 'string';
        return 'string';
    }

    private isISODate(value: string): boolean {
        const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?$/;
        if (!isoDateRegex.test(value)) return false;
        const date = new Date(value);
        return !isNaN(date.getTime());
    }

    private isUUID(value: string): boolean {
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        return uuidRegex.test(value);
    }

    private isEmail(value: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    }

    private isURL(value: string): boolean {
        try {
            new URL(value);
            return true;
        } catch {
            return false;
        }
    }

    private inferArrayType(array: JSONArray, suggestedName: string, depth: number): string {
        if (array.length === 0) {
            return 'any[]';
        }

        // Check if all elements have the same type
        const types = new Set(array.map(item => this.inferType(item, suggestedName, depth + 1)));

        if (types.size === 1) {
            const elementType = types.values().next().value!;
            return `${elementType}[]`;
        }

        // Union type for mixed arrays
        const unionType = Array.from(types).join(' | ');
        return `(${unionType})[]`;
    }

    private inferObjectType(obj: JSONObject, suggestedName: string, depth: number): string {
        const interfaceName = this.generateUniqueName(suggestedName);

        const properties: PropertyDefinition[] = [];
        const keys = this.options.sortKeys ? Object.keys(obj).sort() : Object.keys(obj);

        for (const key of keys) {
            const value = obj[key];
            const propName = this.sanitizePropertyName(key);
            const propType = this.inferType(value, this.toPascalCase(key), depth + 1);

            // Check if property is optional (null values or missing in some objects)
            const isOptional = this.options.optionalProperties || value === null;

            properties.push({
                name: propName,
                type: propType,
                optional: isOptional,
                readonly: this.options.readonlyProperties,
            });
        }

        const definition: InterfaceDefinition = {
            name: interfaceName,
            properties,
        };

        this.interfaces.set(interfaceName, definition);

        return interfaceName;
    }

    private generateUniqueName(baseName: string): string {
        const sanitized = this.sanitizeName(baseName);
        const prefixed = `${this.options.interfacePrefix}${sanitized}${this.options.interfaceSuffix}`;

        const count = this.nameCounter.get(prefixed) || 0;
        this.nameCounter.set(prefixed, count + 1);

        if (count === 0) {
            return prefixed;
        }
        return `${prefixed}${count + 1}`;
    }

    private sanitizeName(name: string): string {
        return name
            .replace(/[^a-zA-Z0-9_$]/g, '_')
            .replace(/^_+/, '')
            .replace(/_+$/, '')
            .replace(/^(\d)/, '_$1'); // Can't start with number
    }

    private sanitizePropertyName(name: string): string {
        // Keep original property name but escape if needed
        if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(name)) {
            return name;
        }
        return `"${name.replace(/"/g, '\\"')}"`;
    }

    private toPascalCase(str: string): string {
        return str
            .replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '')
            .replace(/^(.)/, (_, c) => c.toUpperCase());
    }

    private generateOutput(rootName: string): string {
        const lines: string[] = [];

        // Generate all interfaces in dependency order
        const visited = new Set<string>();
        const ordered: InterfaceDefinition[] = [];

        const visit = (name: string) => {
            if (visited.has(name)) return;
            visited.add(name);

            const def = this.interfaces.get(name);
            if (!def) return;

            // Visit dependencies first
            for (const prop of def.properties) {
                const typeName = this.extractTypeName(prop.type);
                if (this.interfaces.has(typeName)) {
                    visit(typeName);
                }
            }

            ordered.push(def);
        };

        visit(rootName);

        // Generate code
        for (const def of ordered) {
            lines.push(this.generateInterface(def));
            lines.push(''); // Empty line between interfaces
        }

        return lines.join('\n').trim() + '\n';
    }

    private extractTypeName(type: string): string {
        // Remove array brackets, nullable, etc.
        return type.replace(/\[\]$/, '').replace(/\|.*$/, '').trim();
    }

    private generateInterface(def: InterfaceDefinition): string {
        const indent = ' '.repeat(this.options.indentSize);
        const keyword = this.options.useTypeAlias ? 'type' : 'interface';
        const declaration = `${keyword} ${def.name} {`;

        const lines = [declaration];

        for (const prop of def.properties) {
            let propLine = '';

            if (this.options.readonlyProperties || prop.readonly) {
                propLine += 'readonly ';
            }

            propLine += prop.name;

            if (prop.optional) {
                propLine += '?';
            }

            propLine += `: ${prop.type};`;

            lines.push(`${indent}${propLine}`);
        }

        lines.push('}');

        return lines.join('\n');
    }
}

// Additional utility: Convert JSON Schema to TypeScript
export function jsonSchemaToTypeScript(schema: any, name: string = 'Root'): string {
    // Simplified JSON Schema to TypeScript conversion
    const converter = new JSONToTSConverter({ useTypeAlias: true });
    return convertSchema(schema, name, converter);

    function convertSchema(schema: any, name: string, converter: JSONToTSConverter): string {
        if (schema.type === 'object' && schema.properties) {
            const props: PropertyDefinition[] = [];
            for (const [key, value] of Object.entries(schema.properties)) {
                const propSchema = value as any;
                props.push({
                    name: key,
                    type: schemaTypeToTS(propSchema),
                    optional: !schema.required?.includes(key),
                    readonly: false,
                });
            }
            const def: InterfaceDefinition = { name, properties: props };
            converter['interfaces'].set(name, def);
            return converter.generateOutput(name);
        }
        return '';

        function schemaTypeToTS(schema: any): string {
            switch (schema.type) {
                case 'string':
                    if (schema.format === 'date-time') return 'Date';
                    if (schema.format === 'uuid') return 'string';
                    return 'string';
                case 'number':
                case 'integer':
                    return 'number';
                case 'boolean':
                    return 'boolean';
                case 'array':
                    return `${schemaTypeToTS(schema.items)}[]`;
                case 'object':
                    return 'Record<string, any>';
                default:
                    return 'any';
            }
        }
    }
}