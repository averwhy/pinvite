import { redirect } from '@sveltejs/kit';
import { TITLE, DESCRIPTION, DATE, TIME, LOCATION, CONTACT, GUESTS, FOOTER } from '$env/static/private';
import { COOKIE_NAME } from '$lib/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    return {
        title: TITLE,
        description: DESCRIPTION,
        date: DATE,
        time: TIME,
        location: LOCATION,
        contact: CONTACT,
        guests: GUESTS,
        footer: FOOTER
    };
};

export const actions: Actions = {
    logout: async ({ cookies }) => {
        cookies.delete(COOKIE_NAME, { path: '/' });
        throw redirect(303, '/');
    }
};
