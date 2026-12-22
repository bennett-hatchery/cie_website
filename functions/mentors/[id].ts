import { handleDeleteByTable, handleUpdateMentor } from '../lib/cmsHandlers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPut = handleUpdateMentor;
export const onRequestDelete: PagesFunction<Env, 'id', PagesContextData> = (context) =>
    handleDeleteByTable(context, 'mentors', 'Mentor');
