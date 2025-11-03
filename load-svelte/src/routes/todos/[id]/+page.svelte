<script lang="ts">
    import type { PageData } from './$types';
    let {data}: {data: PageData} = $props();

    import { invalidate } from '$app/navigation';
    import {goto} from '$app/navigation';


    async function updateTodo() {
        // simulate updating todo
        console.log(`Updating todo  ....`);
        

        // invalidate the todo
         await invalidate('todo:${data.todo.id}');
    }

    async function deleteTodo() {
        // simulate deleting todo
        console.log(`Deleting todo  ....`);
        await goto('/todos');
    }


    function goBack() {
       goto('/todos');
    }
   

</script>

<div class="max-w-2xl mx-auto mt-8 p-6">
    <div class="bg-white rounded-lg shadow-lg p-8">
        <div class="flex justify-between items-start mb-6">
            
            
            <h1 class="text-3xl font-bold text-gray-800">Todo Deatils</h1>

            <button onclick={goBack} 
                class="text-blue-600 hover:text-blue-800 transition-colors"
            >
            Back to List</button>
        </div>

        <div class="space-y-6">
            <div class="border-b border-gray-200 pb-4">
                <h2 class="text-xl font-semibold text-gray-700 mb-2">Task</h2>
                <p class="text-gray-800">{data.todo.title}</p>
            </div>

            <div class="border-b border-gray-200 pb-4">
                <h2 class="text-xl font-semibold text-gray-700 mb-2">Status</h2>
                <span class="inline-block px-3 py-1 rounded-full text-sm font-medium {data.todo.completed ? 'bg-green-100 text-gree-800' : 'bg-yellow-100 text-yellow-800'}">
                    {data.todo.completed ? 'Completed' : 'Pending'}
                </span>
            </div>

            <div class="borde-b border-gray-200 pb-4">
                <h2 class="text-xl font-semibold text-gray-700 mb-2">Assigned To</h2>
                <p class="text-gray-800">{data.user.name}</p>
                <p class="text-gray-500 text-sm"> {data.user.email}</p>

            </div>

            <div>
                <p class="text-sm text-gray-500">
                    Last Updated {new Date(data.lastUpdated).toLocaleString()}
                </p>
            </div>
        </div>

        <div class="flex gap-4 mt-8">
            <button onclick={updateTodo}
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover_blue-700 transition-colors">Markas {data.todo.completed ? 'Pending' : 'Completed'}</button>

            <button onclick={deleteTodo} class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">Delete </button>
        </div>
    </div>
</div>