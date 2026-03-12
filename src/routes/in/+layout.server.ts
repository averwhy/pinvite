import { redirect } from '@sveltejs/kit';
import { INVITE_PASSWORD } from '$env/static/private';
import { hashPassword, COOKIE_NAME } from '$lib/auth';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ cookies }) => {
    const token = cookies.get(COOKIE_NAME);
    if (!token) {
        throw redirect(302, '/');
    }

    const expected = await hashPassword(INVITE_PASSWORD);
    if (token !== expected) {
        cookies.delete(COOKIE_NAME, { path: '/' });
        throw redirect(302, '/');
    }
};
