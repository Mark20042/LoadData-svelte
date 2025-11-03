<script lang="ts">
    import type { PageData } from './$types';
    let {data}: {data: PageData} = $props();
</script>


<div class="max-w-4xl mx-auto mt-8 p-6">
    <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Profile</h1>

        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <h2 class="text-xl font-semibold text-gray-700 mb-4">Contact Information</h2>
                <div class="space-y-3">
        <div class="text-gray-700"><span class="font-semibold">Name:</span> {data.user.name}</div>
        <div class="text-gray-700"><span class="font-semibold">Email:</span> {data.user.email}</div>
        <div class="text-gray-700"><span class="font-semibold">Phone:</span> {data.user.phone}</div>
        <div class="text-gray-700"><span class="font-semibold">Website:</span> {data.user.website}</div>
        </div>
        </div>
</div>
    </div>
    <h2 class="text-xl font-semibold text-gray-700 mb-4 ">Recent Posts</h2>
    {#if data.hasPostsError}
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p class="text-yellow-800 text-sm">
                Unable to load posts at this time. The profile information is still available.
            </p>
        </div>
        {:else if data.posts.length === 0}
        <p class="text-gray-500 italic">No posts available</p>
        {:else}
        <div class="space-y-3">
            {#each data.posts.slice(0, 3) as post}
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">{post.title}</h3>
                    <p class="text-gray-600 mb-4">{post.body.slice(0, 100)}...</p>
                </div>
            {/each}
        </div>
    {/if}
    </div>
