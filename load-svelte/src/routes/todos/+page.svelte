<script lang="ts">
	import { invalidate, invalidateAll } from '$app/navigation';

	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let autoRefresh = $state(false);

	let refreshInterval: ReturnType<typeof setInterval> | null = $state(null);

	//Manually invalidate specific data
	async function refreshTodos() {
		await invalidate('todos:list');
	}

	//Manually invalidate all data
	async function refreshAll() {
		await invalidateAll();
	}

	// simulate updating todo's completeion status
	async function toggleTodo(id: number) {
		console.log(`Toggling todo ${id}`);

		await invalidate('todos:list');
	}

	//toggle auto-refresh
	function toggleAutoRefresh() {
		autoRefresh = !autoRefresh;

		// --- LOGIC FIX ---
		// The original logic was reversed. This now correctly
		// starts the interval when autoRefresh is ON (true)
		// and stops it when autoRefresh is OFF (false).
		if (autoRefresh) {
			// Start the interval
			refreshInterval = setInterval(() => {
				console.log('Auto-refreshing...');
				invalidate('todos:list');
			}, 5000);
		} else {
			// Clear the interval
			if (refreshInterval) {
				clearInterval(refreshInterval);
				refreshInterval = null;
			}
		}
	}

	onMount(() => {
		return () => {
			if (refreshInterval) {
				clearInterval(refreshInterval);
			}
		};
	});
</script>

<div class="min-h-screen bg-gray-100 py-8">
	<div class="max-w-4xl mx-auto p-6">
		<div class="bg-white rounded-lg shadow-lg p-8">
			<div class="flex justify-between items-center mb-8">
				<h1 class="text-3xl font-bold text-gray-800">Todo List</h1>
				<div class="text-sm text-gray-500">
					Last Updated: {new Date(data.lastUpdated).toLocaleString()}
				</div>
			</div>

			<div class="flex flex-wrap gap-4 mb-8">
				<button
					onclick={refreshTodos}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
					>Refresh Todos</button
				>
				<button
					onclick={refreshAll}
					class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
					>Refresh All</button
				>
				<button
					onclick={toggleAutoRefresh}
					class="px-4 py-2 text-white rounded-lg {autoRefresh
						? 'bg-red-600 hover:bg-red-700'
						: 'bg-gray-600 hover:bg-gray-700'} transition-all duration-300 focus:outline-none focus:ring-2 {autoRefresh
						? 'focus:ring-red-500'
						: 'focus:ring-gray-500'} focus:ring-offset-2"
					>{autoRefresh ? 'Stop Auto Refresh' : 'Start Auto Refresh'}</button
				>
			</div>

			<div class="space-y-3">
				{#each data.todos as todo}
					<div
						class="flex items-center justify-between p-4 border border-gray-200 rounded-lg transition-colors hover:bg-gray-50"
					>
						<div class="flex items-center space-x-3">
							<input
								type="checkbox"
								checked={todo.completed}
								onchange={() => toggleTodo(todo.id)}
								class="w-4 h-4 text-blue-600 bg-gray-800 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
							/>
							<p class="text-gray-800 {todo.completed ? 'line-through text-gray-400' : ''}">
								{todo.title}
							</p>
						</div>
						<div class="text-sm font-medium {todo.completed ? 'text-green-600' : 'text-gray-500'}">
							{todo.completed ? 'Completed' : 'Not Completed'}
						</div>
					</div>
				{/each}

				{#if autoRefresh}
					<p class="text-gray-500 italic text-center text-sm pt-2">Auto-refreshing...</p>
				{/if}

				<div
					class="flex items-center justify-between p-4 border border-gray-200 border-dashed rounded-lg"
				>
					<div class="flex items-center space-x-3">
						<input
							type="checkbox"
							class="w-4 h-4 text-gray-300 bg-gray-100 border-gray-300 rounded"
							disabled
						/>
						<p class="text-gray-400 italic">Add New Todo</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>