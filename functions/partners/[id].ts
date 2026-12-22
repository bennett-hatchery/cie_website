import { handleDeleteByTable, handleUpdatePartner } from '../lib/cmsHandlers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPut = handleUpdatePartner;
export const onRequestDelete: PagesFunction<Env, 'id', PagesContextData> = (context) =>
    handleDeleteByTable(context, 'partners', 'Partner');
