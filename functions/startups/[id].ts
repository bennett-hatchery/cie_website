import { handleDeleteByTable, handleUpdateStartup } from '../lib/cmsHandlers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPut = handleUpdateStartup;
export const onRequestDelete: PagesFunction<Env, 'id', PagesContextData> = (context) =>
    handleDeleteByTable(context, 'startups', 'Startup');
