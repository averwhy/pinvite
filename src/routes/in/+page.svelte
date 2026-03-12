<script lang="ts">
    import { onMount } from "svelte";
    import { fade } from "svelte/transition";
    import RotateCcw from "@lucide/svelte/icons/rotate-ccw";

    let { data } = $props();

    const CHAR_MS = 35;
    const LINE_DELAY = 600;

    // svelte-ignore state_referenced_locally
    const lines: string[] = [
        data.title,
        data.description,
        `date - ${data.date}`,
        `time - ${data.time}`,
        `location - ${data.location}`,
        `contact - ${data.contact}`,
        `who can i bring? - ${data.guests}`,
        data.footer,
    ];

    let displayed: string[] = $state(lines.map(() => ""));
    let cursors: boolean[] = $state(lines.map(() => false));
    let cardVisible = $state(false);
    let showLogout = $state(false);

    onMount(() => {
        let cancelled = false;

        async function typeAll() {
            for (let i = 0; i < lines.length; i++) {
                if (cancelled) return;
                cursors[i] = true;

                for (let c = 0; c <= lines[i].length; c++) {
                    if (cancelled) return;
                    displayed[i] = lines[i].slice(0, c);
                    await new Promise((r) => setTimeout(r, CHAR_MS));
                }

                cursors[i] = false;

                // Show card border once we finish the description (line index 1)
                if (i === 1) {
                    await new Promise((r) => setTimeout(r, LINE_DELAY / 2));
                    cardVisible = true;
                }

                if (i < lines.length - 1) {
                    await new Promise((r) => setTimeout(r, LINE_DELAY));
                }
            }

            await new Promise((r) => setTimeout(r, LINE_DELAY / 2));
            showLogout = true;
        }

        typeAll();
        return () => {
            cancelled = true;
        };
    });
</script>

<div class="flex min-h-svh items-center justify-center px-6">
    <div class="w-full max-w-md space-y-8 text-center">
        <h1 class="text-4xl font-bold tracking-tight">
            {displayed[0]}<span
                class="inline-block w-0.5 translate-y-px bg-foreground align-baseline"
                class:opacity-0={!cursors[0]}
                class:animate-blink={cursors[0]}>&nbsp;</span
            >
        </h1>

        {#if displayed[1].length > 0}
            <p class="text-muted-foreground text-lg leading-relaxed">
                {displayed[1]}<span
                    class="inline-block w-0.5 translate-y-px bg-muted-foreground align-baseline"
                    class:opacity-0={!cursors[1]}
                    class:animate-blink={cursors[1]}>&nbsp;</span
                >
            </p>
        {/if}

        <div
            class="space-y-4 rounded-lg border p-6 text-left transition-all duration-500"
            class:border-border={cardVisible}
            class:border-transparent={!cardVisible}
            class:opacity-0={!cardVisible && displayed[2].length === 0}
        >
            {#each [2, 3, 4, 5, 6] as idx}
                {#if displayed[idx].length > 0}
                    {@const parts = displayed[idx].split(" - ")}
                    <div class="flex items-start gap-3">
                        <span class="text-muted-foreground shrink-0"
                            >{parts[0].replace(" -", "")}</span
                        >
                        <span class="ml-auto text-right"
                            >{parts[1] ?? ""}<span
                                class="inline-block w-0.5 translate-y-px bg-foreground align-baseline"
                                class:opacity-0={!cursors[idx]}
                                class:animate-blink={cursors[idx]}>&nbsp;</span
                            ></span
                        >
                    </div>
                {/if}
            {/each}
        </div>
        <div class="text-sm text-muted-foreground">
            {displayed[7]}<span
                class="inline-block w-0.5 translate-y-px bg-muted-foreground align-baseline"
                class:opacity-0={!cursors[7]}
                class:animate-blink={cursors[7]}>&nbsp;</span
            >
        </div>
    </div>
</div>

{#if showLogout}
    <form
        method="POST"
        action="?/logout"
        class="fixed right-6 bottom-6"
        in:fade={{ duration: 300 }}
    >
        <button
            type="submit"
            class="text-muted-foreground hover:text-foreground border-border bg-background/80 hover:bg-background inline-flex items-center justify-center rounded-full border p-3 shadow-sm backdrop-blur transition-colors"
            aria-label="Log out"
            title="Log out"
        >
            <RotateCcw class="h-4 w-4" />
        </button>
    </form>
{/if}

<style>
    @keyframes blink {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0;
        }
    }
    :global(.animate-blink) {
        animation: blink 0.7s step-end infinite;
    }
</style>
