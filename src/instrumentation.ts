// instrumentation.js - Place in your project root
export async function register() {
    // This function runs once when your Next.js server starts
    if (process.env.NEXT_RUNTIME === 'nodejs') {
        // Add your initialization code here (monitoring, logging, etc.)
        console.log('Server started - instrumentation initialized');
    }
}
