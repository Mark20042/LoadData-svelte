<script lang="ts">
    import type { PageData } from './$types';
    let {data}: {data: PageData} = $props();
</script>

<div class="max-w-4xl mx-auto mt-8 p-6">
    <article class="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-4">
            {data.post.title}
        </h1>
        <p class="text-gray-600 mb-6">
            By {data.author.name} 
        </p>
        <div class="prose prose-lg text-gray-700">
            {data.post.body}
        </div>

    </article>

    <section class="bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Comments ({data.comments.length})</h2>
        <div class="space-y-6">
            {#each data.comments as comment}
                <div class="border-b pb-4">
                    <p class="text-gray-800 font-semibold mb-2">{comment.name} (<a href="mailto:{comment.email}" class="text-blue-600 hover:underline">{comment.email}</a>)</p>
                    <p class="text-gray-700">{comment.body}</p>
                </div>
            {/each}
        </div>
    </section>
</div>