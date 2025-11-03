<script lang="ts">
    import type { PageData } from './$types';
    let {data}: {data: PageData} = $props();
</script>


<div class="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
    <h1 class="text-2xl font-bold text-gray-800 mb-4">User Profile</h1>
    <div class="space-y-2">
        <p class="text-gray-600"><span class="font-semibold">
            Name:
        </span>{data.user.name}</p>
        <p class="text-gray-600"><span class="font-semibold">
            Email:
        </span>{data.user.email}</p>
        <p class="text-gray-600"><span class="font-semibold">
            Phone:
        </span>{data.user.phone}</p>
        <p class="text-gray-600"><span class="font-semibold">
            Website:
        </span>{data.user.website}</p>
    </div>
</div>