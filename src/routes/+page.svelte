<script lang="ts">
    import { enhance } from "$app/forms";
    import { goto } from "$app/navigation";
    import { fade } from "svelte/transition";
    import Input from "$lib/components/ui/input/input.svelte";
    import ArrowRight from "@lucide/svelte/icons/arrow-right";

    let { form } = $props();
    let loading = $state(false);
    let visible = $state(true);
    let leaving = $state(false);
</script>

{#if visible}
    <div
        class="flex min-h-svh items-center justify-center"
        in:fade={{ duration: 600 }}
        out:fade={{ duration: 500 }}
    >
        <form
            method="POST"
            use:enhance={() => {
                loading = true;
                return async ({ result, update }) => {
                    if (result.type === "redirect") {
                        leaving = true;
                        visible = false;
                        await new Promise((r) => setTimeout(r, 550));
                        goto(result.location);
                    } else {
                        loading = false;
                        await update();
                    }
                };
            }}
            class="w-1/2 max-w-xs space-y-4 sm:w-1/8"
        >
            <div class="flex items-center gap-2">
                <Input
                    name="password"
                    type="default"
                    placeholder=""
                    autocomplete="off"
                    disabled={loading}
                    class="text-center text-base tracking-widest"
                />
                <button
                    type="submit"
                    disabled={loading}
                    class="border-border text-muted-foreground hover:text-foreground hover:border-foreground inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Submit password"
                >
                    <ArrowRight class="h-4 w-4" />
                </button>
            </div>
            {#if form?.incorrect && !leaving}
                <p
                    class="text-destructive text-center text-sm"
                    in:fade={{ duration: 200 }}
                >
                    wrong password
                </p>
            {/if}
        </form>
    </div>
{/if}
