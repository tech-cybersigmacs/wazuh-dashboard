import { SavedObject, SavedObjectsClientContract } from '../types';
export interface UpdateDataSourceNameInVegaSpecProps {
    spec: string;
    newDataSourceName: string;
}
export declare const updateDataSourceNameInVegaSpec: (props: UpdateDataSourceNameInVegaSpecProps) => string;
export declare const getDataSourceTitleFromId: (dataSourceId: string, savedObjectsClient: SavedObjectsClientContract) => Promise<any>;
export declare const extractVegaSpecFromSavedObject: (savedObject: SavedObject) => any;
//# sourceMappingURL=utils.d.ts.map