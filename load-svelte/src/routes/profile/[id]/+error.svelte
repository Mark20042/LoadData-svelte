<script lang="ts">
    import {page} from '$app/stores';
    import {goto} from '$app/navigation';

    
 function goHome() {
        goto('/');
    }
function goBack() {
        history.back();
    }

function retry() {
       location.reload();
    }
</script>



<div class="max-w-md mx-auto mt-16 p-6 text-center">
    <div class="bg-white rounded-lg shadow-lg p-8">
        <div class="text-red-500 mb-4">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-800 mb-4">
           {page.status === 404 ? 'Profile Not Found' : 'An Error Occurred'}
        </h1>
        <p class="text-gray-600 mb-6">
            {page.error?.message || 'Sorry, something went wrong while loading the profile.'}
        </p>
        <div class="space-y-3">
            <button 
            onclick={retry}
            class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
                try Again
            </button>
            <button 
            onclick={goBack}
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded">
                Go Back
            </button>
            <button 
            onclick={goHome}
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded">
                Home
            </button>
        </div>
        </div>
    </div>
