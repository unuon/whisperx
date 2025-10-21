import { ExtensionPathType, ExtensionType } from "./types/index.js";
export declare class Extension {
    #private;
    readonly config: ExtensionType;
    module: any;
    constructor(config: ExtensionType, previousExtensions: Extension[]);
    get extendedName(): string;
    loadMain(args: any): Promise<void>;
    static new(previousExtensions: Extension[], extensionsPath: ExtensionPathType, extensionSubPath: string): Promise<Extension | undefined>;
}
