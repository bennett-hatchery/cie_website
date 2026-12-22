import { handleDeleteByTable, handleUpdateFunding } from '../lib/cmsHandlers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPut = handleUpdateFunding;
export const onRequestDelete: PagesFunction<Env, 'id', PagesContextData> = (context) =>
    handleDeleteByTable(context, 'funding_opportunities', 'Funding opportunity');
