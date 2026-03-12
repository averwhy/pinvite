import { fail, redirect } from '@sveltejs/kit';
import { INVITE_PASSWORD } from '$env/static/private';
import { hashPassword, COOKIE_NAME } from '$lib/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
    const token = cookies.get(COOKIE_NAME);
    if (token) {
        const expected = await hashPassword(INVITE_PASSWORD);
        if (token === expected) {
            throw redirect(302, '/in');
        }
    }
};

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const data = await request.formData();
        const password = data.get('password')?.toString() ?? '';

        if (password !== INVITE_PASSWORD) {
            return fail(401, { incorrect: true });
        }

        const token = await hashPassword(password);
        cookies.set(COOKIE_NAME, token, {
            path: '/',
            httpOnly: true,
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 30 // 30 days
        });

        throw redirect(303, '/in');
    }
};
