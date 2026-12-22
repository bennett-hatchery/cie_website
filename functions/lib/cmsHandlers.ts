import { okSuccess, parseIdParam, readBody, requireAdmin } from './crudHelpers';
import { Env, PagesContextData } from './types';
import {
    ALLOWED_SITE_CONTENT_KEYS,
    isValidEmail,
    optionalString,
    optionalUrl,
    requireString,
    validationError,
} from './validation';

function parseStartupPayload(body: Record<string, any>, existingLogo?: string | null) {
    const errors: Record<string, string[]> = {};
    const name = requireString(body.name, 'name');
    const founders = requireString(body.founders, 'founders');
    const description = requireString(body.description, 'description', 20000);
    const sector = requireString(body.sector, 'sector');
    const stage = requireString(body.stage, 'stage');
    const fundingStage = requireString(body.funding_stage, 'funding_stage');
    const emailRaw = typeof body.email === 'string' ? body.email.trim() : '';

    if (name.error) errors.name = [name.error];
    if (founders.error) errors.founders = [founders.error];
    if (description.error) errors.description = [description.error];
    if (sector.error) errors.sector = [sector.error];
    if (stage.error) errors.stage = [stage.error];
    if (fundingStage.error) errors.funding_stage = [fundingStage.error];
    if (!emailRaw || !isValidEmail(emailRaw)) errors.email = ['Please provide a valid email address.'];

    const website = optionalUrl(body.website, 'website');
    const linkedin = optionalUrl(body.linkedin, 'linkedin');
    const twitter = optionalUrl(body.twitter, 'twitter');
    if (website.error) errors.website = [website.error];
    if (linkedin.error) errors.linkedin = [linkedin.error];
    if (twitter.error) errors.twitter = [twitter.error];

    if (Object.keys(errors).length > 0) return { errors };

    const logo =
        optionalString(body.logo, 2048) ??
        existingLogo ??
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=250&auto=format&fit=crop';

    return {
        data: {
            name: name.value,
            logo,
            founders: founders.value,
            description: description.value,
            sector: sector.value,
            stage: stage.value,
            funding_stage: fundingStage.value,
            website: website.value,
            linkedin: linkedin.value,
            twitter: twitter.value,
            email: emailRaw,
        },
    };
}

export async function handleCreateStartup(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseStartupPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO startups (name, logo, founders, description, sector, stage, funding_stage, website, linkedin, twitter, email)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.name, d.logo, d.founders, d.description, d.sector, d.stage, d.funding_stage, d.website, d.linkedin, d.twitter, d.email)
        .run();
    return okSuccess('Startup created successfully.');
}

export async function handleUpdateStartup(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const existing = await context.env.DB.prepare('SELECT logo FROM startups WHERE id = ?').bind(id).first<{ logo: string }>();
    if (!existing) return Response.json({ message: 'Startup not found.' }, { status: 404 });

    const parsed = parseStartupPayload(await readBody(context.request), existing.logo);
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE startups SET name=?, logo=?, founders=?, description=?, sector=?, stage=?, funding_stage=?, website=?, linkedin=?, twitter=?, email=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.name, d.logo, d.founders, d.description, d.sector, d.stage, d.funding_stage, d.website, d.linkedin, d.twitter, d.email, id)
        .run();
    return okSuccess('Startup updated successfully.');
}

export async function handleDeleteByTable(
    context: EventContext<Env, 'id', PagesContextData>,
    table: string,
    label: string
) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    await context.env.DB.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
    return okSuccess(`${label} deleted successfully.`);
}

function parseEventPayload(body: Record<string, any>, existingBanner?: string | null) {
    const errors: Record<string, string[]> = {};
    const title = requireString(body.title, 'title');
    const description = requireString(body.description, 'description', 20000);
    const date = requireString(body.date, 'date');
    const regLink = optionalUrl(body.reg_link, 'reg_link');

    if (title.error) errors.title = [title.error];
    if (description.error) errors.description = [description.error];
    if (date.error) errors.date = [date.error];
    if (regLink.error) errors.reg_link = [regLink.error];
    if (Object.keys(errors).length > 0) return { errors };

    const banner =
        optionalString(body.banner, 2048) ??
        existingBanner ??
        'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop';

    return {
        data: {
            title: title.value,
            description: description.value,
            date: date.value,
            time: optionalString(body.time, 255),
            location: optionalString(body.location, 255),
            banner,
            reg_link: regLink.value,
            is_completed: body.is_completed ? 1 : 0,
        },
    };
}

export async function handleCreateEvent(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseEventPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO events (title, description, date, time, location, banner, reg_link, is_completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.title, d.description, d.date, d.time, d.location, d.banner, d.reg_link, d.is_completed)
        .run();
    return okSuccess('Event created successfully.');
}

export async function handleUpdateEvent(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const existing = await context.env.DB.prepare('SELECT banner FROM events WHERE id = ?').bind(id).first<{ banner: string }>();
    if (!existing) return Response.json({ message: 'Event not found.' }, { status: 404 });

    const parsed = parseEventPayload(await readBody(context.request), existing.banner);
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE events SET title=?, description=?, date=?, time=?, location=?, banner=?, reg_link=?, is_completed=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.title, d.description, d.date, d.time, d.location, d.banner, d.reg_link, d.is_completed, id)
        .run();
    return okSuccess('Event updated successfully.');
}

function parseNewsPayload(body: Record<string, any>, existingImage?: string | null) {
    const errors: Record<string, string[]> = {};
    const title = requireString(body.title, 'title');
    const content = requireString(body.content, 'content', 50000);
    const category = requireString(body.category, 'category');
    const date = requireString(body.date, 'date');
    if (title.error) errors.title = [title.error];
    if (content.error) errors.content = [content.error];
    if (category.error) errors.category = [category.error];
    if (date.error) errors.date = [date.error];
    if (Object.keys(errors).length > 0) return { errors };

    const image =
        optionalString(body.image, 2048) ??
        existingImage ??
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80';

    return {
        data: {
            title: title.value,
            content: content.value,
            image,
            category: category.value,
            date: date.value,
            author: optionalString(body.author, 255) || 'CIE Editorial',
        },
    };
}

export async function handleCreateNews(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseNewsPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO news (title, content, image, category, date, author) VALUES (?, ?, ?, ?, ?, ?)`
    )
        .bind(d.title, d.content, d.image, d.category, d.date, d.author)
        .run();
    return okSuccess('News article created successfully.');
}

export async function handleUpdateNews(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const existing = await context.env.DB.prepare('SELECT image FROM news WHERE id = ?').bind(id).first<{ image: string }>();
    if (!existing) return Response.json({ message: 'News article not found.' }, { status: 404 });

    const parsed = parseNewsPayload(await readBody(context.request), existing.image);
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE news SET title=?, content=?, image=?, category=?, date=?, author=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.title, d.content, d.image, d.category, d.date, d.author, id)
        .run();
    return okSuccess('News article updated successfully.');
}

function parseMentorPayload(body: Record<string, any>, existingImage?: string | null) {
    const errors: Record<string, string[]> = {};
    const name = requireString(body.name, 'name');
    const role = requireString(body.role, 'role');
    const organization = requireString(body.organization, 'organization');
    const category = requireString(body.category, 'category');
    const bio = requireString(body.bio, 'bio', 20000);
    const linkedin = optionalUrl(body.linkedin, 'linkedin');
    const email = optionalString(body.email, 255);

    if (name.error) errors.name = [name.error];
    if (role.error) errors.role = [role.error];
    if (organization.error) errors.organization = [organization.error];
    if (category.error) errors.category = [category.error];
    if (bio.error) errors.bio = [bio.error];
    if (linkedin.error) errors.linkedin = [linkedin.error];
    if (email && !isValidEmail(email)) errors.email = ['Please provide a valid email address.'];
    if (Object.keys(errors).length > 0) return { errors };

    let expertiseArr: string[] = [];
    if (Array.isArray(body.expertise)) {
        expertiseArr = body.expertise.map(String).map((s) => s.trim()).filter(Boolean);
    } else if (typeof body.expertise === 'string') {
        expertiseArr = body.expertise.split(',').map((s) => s.trim()).filter(Boolean);
    }

    const image = optionalString(body.image, 2048) ?? existingImage ?? '/assets/Team/sidharth shankar.png';
    const order = Number.isFinite(Number(body.order)) ? Math.trunc(Number(body.order)) : 0;

    return {
        data: {
            name: name.value,
            role: role.value,
            organization: organization.value,
            category: category.value,
            bio: bio.value,
            expertise: JSON.stringify(expertiseArr),
            image,
            email,
            linkedin: linkedin.value,
            order,
        },
    };
}

export async function handleCreateMentor(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseMentorPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO mentors (name, role, organization, category, bio, expertise, image, email, linkedin, "order")
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.name, d.role, d.organization, d.category, d.bio, d.expertise, d.image, d.email, d.linkedin, d.order)
        .run();
    return okSuccess('Mentor added successfully.');
}

export async function handleUpdateMentor(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const existing = await context.env.DB.prepare('SELECT image FROM mentors WHERE id = ?').bind(id).first<{ image: string }>();
    if (!existing) return Response.json({ message: 'Mentor not found.' }, { status: 404 });

    const parsed = parseMentorPayload(await readBody(context.request), existing.image);
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE mentors SET name=?, role=?, organization=?, category=?, bio=?, expertise=?, image=?, email=?, linkedin=?, "order"=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.name, d.role, d.organization, d.category, d.bio, d.expertise, d.image, d.email, d.linkedin, d.order, id)
        .run();
    return okSuccess('Mentor updated successfully.');
}

function parsePartnerPayload(body: Record<string, any>, existingLogo?: string | null) {
    const errors: Record<string, string[]> = {};
    const name = requireString(body.name, 'name');
    const category = requireString(body.category, 'category');
    const description = requireString(body.description, 'description', 20000);
    const website = optionalUrl(body.website, 'website');

    if (name.error) errors.name = [name.error];
    if (category.error) errors.category = [category.error];
    if (description.error) errors.description = [description.error];
    if (website.error) errors.website = [website.error];
    if (Object.keys(errors).length > 0) return { errors };

    const logo = optionalString(body.logo, 2048) ?? existingLogo ?? '/assets/Sponsors/Amazon AWS.png';
    const order = Number.isFinite(Number(body.order)) ? Math.trunc(Number(body.order)) : 0;

    return {
        data: {
            name: name.value,
            category: category.value,
            description: description.value,
            logo,
            badge: optionalString(body.badge, 255) || 'Partner',
            website: website.value,
            order,
        },
    };
}

export async function handleCreatePartner(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parsePartnerPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO partners (name, category, description, logo, badge, website, "order") VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.name, d.category, d.description, d.logo, d.badge, d.website, d.order)
        .run();
    return okSuccess('Partner added successfully.');
}

export async function handleUpdatePartner(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const existing = await context.env.DB.prepare('SELECT logo FROM partners WHERE id = ?').bind(id).first<{ logo: string }>();
    if (!existing) return Response.json({ message: 'Partner not found.' }, { status: 404 });

    const parsed = parsePartnerPayload(await readBody(context.request), existing.logo);
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE partners SET name=?, category=?, description=?, logo=?, badge=?, website=?, "order"=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.name, d.category, d.description, d.logo, d.badge, d.website, d.order, id)
        .run();
    return okSuccess('Partner updated successfully.');
}

function parseFundingPayload(body: Record<string, any>) {
    const errors: Record<string, string[]> = {};
    const name = requireString(body.name, 'name');
    const eligibility = requireString(body.eligibility, 'eligibility', 10000);
    const deadline = requireString(body.deadline, 'deadline');
    const amount = requireString(body.amount, 'amount');
    const link = requireString(body.link, 'link', 2048);
    const category = requireString(body.category, 'category');
    if (name.error) errors.name = [name.error];
    if (eligibility.error) errors.eligibility = [eligibility.error];
    if (deadline.error) errors.deadline = [deadline.error];
    if (amount.error) errors.amount = [amount.error];
    if (link.error) errors.link = [link.error];
    if (category.error) errors.category = [category.error];
    if (Object.keys(errors).length > 0) return { errors };
    return {
        data: {
            name: name.value,
            eligibility: eligibility.value,
            deadline: deadline.value,
            amount: amount.value,
            link: link.value,
            category: category.value,
        },
    };
}

export async function handleCreateFunding(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseFundingPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO funding_opportunities (name, eligibility, deadline, amount, link, category) VALUES (?, ?, ?, ?, ?, ?)`
    )
        .bind(d.name, d.eligibility, d.deadline, d.amount, d.link, d.category)
        .run();
    return okSuccess('Funding opportunity created successfully.');
}

export async function handleUpdateFunding(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const parsed = parseFundingPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE funding_opportunities SET name=?, eligibility=?, deadline=?, amount=?, link=?, category=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.name, d.eligibility, d.deadline, d.amount, d.link, d.category, id)
        .run();
    return okSuccess('Funding opportunity updated successfully.');
}

function parseExternalPayload(body: Record<string, any>) {
    const errors: Record<string, string[]> = {};
    const name = requireString(body.name, 'name');
    const eligibility = requireString(body.eligibility, 'eligibility', 10000);
    const deadline = requireString(body.deadline, 'deadline');
    const description = requireString(body.description, 'description', 20000);
    const amount = requireString(body.amount, 'amount');
    const link = requireString(body.link, 'link', 2048);
    const category = requireString(body.category, 'category');
    if (name.error) errors.name = [name.error];
    if (eligibility.error) errors.eligibility = [eligibility.error];
    if (deadline.error) errors.deadline = [deadline.error];
    if (description.error) errors.description = [description.error];
    if (amount.error) errors.amount = [amount.error];
    if (link.error) errors.link = [link.error];
    if (category.error) errors.category = [category.error];
    if (Object.keys(errors).length > 0) return { errors };
    return {
        data: {
            name: name.value,
            eligibility: eligibility.value,
            deadline: deadline.value,
            description: description.value,
            amount: amount.value,
            link: link.value,
            category: category.value,
        },
    };
}

export async function handleCreateExternal(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseExternalPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO external_opportunities (name, eligibility, deadline, description, amount, link, category) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.name, d.eligibility, d.deadline, d.description, d.amount, d.link, d.category)
        .run();
    return okSuccess('External opportunity created successfully.');
}

export async function handleUpdateExternal(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const parsed = parseExternalPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE external_opportunities SET name=?, eligibility=?, deadline=?, description=?, amount=?, link=?, category=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.name, d.eligibility, d.deadline, d.description, d.amount, d.link, d.category, id)
        .run();
    return okSuccess('External opportunity updated successfully.');
}

function parseJobPayload(body: Record<string, any>) {
    const errors: Record<string, string[]> = {};
    const title = requireString(body.title, 'title');
    const type = requireString(body.type, 'type', 50);
    if (title.error) errors.title = [title.error];
    if (type.error) errors.type = [type.error];
    if (Object.keys(errors).length > 0) return { errors };
    return {
        data: {
            title: title.value,
            type: type.value,
            company: optionalString(body.company, 255),
            logo: optionalString(body.logo, 2048),
            location: optionalString(body.location, 255),
            duration: optionalString(body.duration, 255),
            stipend: optionalString(body.stipend, 255),
            deadline: optionalString(body.deadline, 255),
            apply_link: optionalString(body.apply_link, 2048),
            description: optionalString(body.description, 20000),
        },
    };
}

export async function handleCreateJob(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const parsed = parseJobPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `INSERT INTO job_openings (title, type, company, logo, location, duration, stipend, deadline, apply_link, description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
        .bind(d.title, d.type, d.company, d.logo, d.location, d.duration, d.stipend, d.deadline, d.apply_link, d.description)
        .run();
    return okSuccess('Job opening created successfully.');
}

export async function handleUpdateJob(context: EventContext<Env, 'id', PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const id = parseIdParam(context.params.id);
    if (!id) return Response.json({ message: 'Invalid ID.' }, { status: 404 });
    const parsed = parseJobPayload(await readBody(context.request));
    if (parsed.errors || !parsed.data) return validationError(parsed.errors!);
    const d = parsed.data;
    await context.env.DB.prepare(
        `UPDATE job_openings SET title=?, type=?, company=?, logo=?, location=?, duration=?, stipend=?, deadline=?, apply_link=?, description=?, updated_at=datetime('now') WHERE id=?`
    )
        .bind(d.title, d.type, d.company, d.logo, d.location, d.duration, d.stipend, d.deadline, d.apply_link, d.description, id)
        .run();
    return okSuccess('Job opening updated successfully.');
}

export async function handleUpdateSiteContents(context: EventContext<Env, any, PagesContextData>) {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;
    const body = await readBody(context.request);
    let items: Record<string, any>[] = Array.isArray(body.contents) ? body.contents : [];
    if (items.length === 0 && typeof body.key === 'string') {
        items = [body];
    }

    for (const item of items) {
        if (!item || typeof item.key !== 'string') continue;
        if (!ALLOWED_SITE_CONTENT_KEYS.has(item.key)) {
            return validationError(
                { key: [`The key '${item.key}' is not in the allowed whitelist.`] },
                'Invalid content key provided.'
            );
        }
        if (item.value !== null && item.value !== undefined) {
            if (typeof item.value !== 'string' || item.value.length > 10000) {
                return validationError(
                    { value: [`The value for '${item.key}' must be a string and not exceed 10000 characters.`] },
                    'Invalid content value provided.'
                );
            }
        }
    }

    for (const item of items) {
        if (!item || typeof item.key !== 'string') continue;
        await context.env.DB.prepare(
            `INSERT INTO site_contents (key, value, label, page, section, type, "group")
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(key) DO UPDATE SET
               value = excluded.value,
               label = excluded.label,
               page = excluded.page,
               section = excluded.section,
               type = excluded.type,
               "group" = excluded."group",
               updated_at = datetime('now')`
        )
            .bind(
                item.key,
                item.value ?? null,
                item.label ?? item.key,
                item.page ?? 'global',
                item.section ?? 'general',
                item.type ?? 'text',
                item.group ?? 'General'
            )
            .run();
    }

    return okSuccess('Site content updated successfully.');
}
