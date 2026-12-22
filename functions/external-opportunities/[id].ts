import { handleDeleteByTable, handleUpdateExternal } from '../lib/cmsHandlers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPut = handleUpdateExternal;
export const onRequestDelete: PagesFunction<Env, 'id', PagesContextData> = (context) =>
    handleDeleteByTable(context, 'external_opportunities', 'External opportunity');
