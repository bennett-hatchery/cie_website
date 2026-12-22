import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';
import React, { FormEventHandler } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in - Hatchery Admin" />

            <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#C41230]/10 text-[#C41230] mb-3">
                    <ShieldCheck className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">
                    Hatchery Admin Login
                </h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Sign in to access site content, banners, mentors &amp; partner management.
                </p>
            </div>

            {status && (
                <div className="mb-4 text-xs font-semibold p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="email" value="Admin Email Address" />

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="mt-1 block w-full text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 focus:border-[#C41230] focus:ring-[#C41230]"
                        autoComplete="username"
                        required
                    />

                    <InputError message={errors.email} className="mt-1.5 text-xs text-red-500" />
                </div>

                <div>
                    <InputLabel htmlFor="password" value="Password" />

                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="mt-1 block w-full text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-3 py-2.5 focus:border-[#C41230] focus:ring-[#C41230]"
                        autoComplete="current-password"
                        required
                    />

                    <InputError message={errors.password} className="mt-1.5 text-xs text-red-500" />
                </div>

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="ms-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                            Remember me
                        </span>
                    </label>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-[#C41230] hover:bg-[#a81a1a] text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                        {processing ? 'Logging In...' : 'Log In To Admin Portal'}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
