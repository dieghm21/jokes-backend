import axios from 'axios';

export interface ChuckNorrisJoke {
    icon_url: string;
    id: string;
    url: string;
    value: string;
}

export interface DadJoke {
    id: string;
    joke: string;
    status: number;
}

export interface PairedJoke {
    chuck: string;
    dad: string;
    combined: string;
}

export async function getChuckNorrisJoke(): Promise<string> {
    try {
        const response = await axios.get<ChuckNorrisJoke>('https://api.chucknorris.io/jokes/random');
        return response.data.value;
    } catch (error) {
        console.error('Error fetching Chuck Norris joke:', error);
        throw new Error('Could not fetch Chuck Norris joke');
    }
}

export async function getDadJoke(): Promise<string> {
    try {
        const response = await axios.get<DadJoke>('https://icanhazdadjoke.com/', {
            headers: {
                'Accept': 'application/json'
            }
        });
        return response.data.joke;
    } catch (error) {
        console.error('Error fetching Dad joke:', error);
        throw new Error('Could not fetch Dad joke');
    }
}

/**
 * Fetches multiple Chuck Norris jokes in parallel
 */
export async function getMultipleChuckNorrisJokes(count: number): Promise<string[]> {
    console.log(`[Service] Requesting ${count} Chuck Norris jokes...`);
    
    const promises = Array.from({ length: count }, () => getChuckNorrisJoke());
    
    try {
        const results = await Promise.all(promises);
        console.log(`[Service] Successfully fetched ${results.length} Chuck Norris jokes`);
        return results;
    } catch (error) {
        console.error('[Service] Error fetching multiple Chuck Norris jokes:', error);
        throw error;
    }
}

/**
 * Fetches multiple Dad jokes in parallel
 */
export async function getMultipleDadJokes(count: number): Promise<string[]> {
    console.log(`[Service] Requesting ${count} Dad jokes...`);
    
    const promises = Array.from({ length: count }, () => getDadJoke());
    
    try {
        const results = await Promise.all(promises);
        console.log(`[Service] Successfully fetched ${results.length} Dad jokes`);
        return results;
    } catch (error) {
        console.error('[Service] Error fetching multiple Dad jokes:', error);
        throw error;
    }
}

/**
 * Combines two jokes creatively
 */
function combineJokes(chuckJoke: string, dadJoke: string): string {
    // Combination strategy: Take the first part of Chuck and connect with Dad
    const chuckPart = chuckJoke.split('.')[0];
    const dadPart = dadJoke.includes('?') ? dadJoke : dadJoke.split('.')[0];
    
    // If the Dad joke is a question-answer format, use only the conclusion
    if (dadPart.includes('?')) {
        const parts = dadJoke.split('?');
        if (parts.length > 1) {
            return `${chuckPart}. Also,${parts[1].trim()}`;
        }
    }
    
    return `${chuckPart}. Meanwhile, ${dadPart}.`;
}

/**
 * Fetches paired jokes from Chuck Norris and Dad Jokes
 */
export async function getPairedJokes(count: number = 5): Promise<PairedJoke[]> {
    console.log(`[Service] Starting to fetch ${count} joke pairs...`);
    
    try {
        // Launch both requests in parallel
        const [chuckJokes, dadJokes] = await Promise.all([
            getMultipleChuckNorrisJokes(count),
            getMultipleDadJokes(count)
        ]);
        
        console.log('[Service] Pairing jokes...');
        
        // Pair the results
        const pairedJokes: PairedJoke[] = chuckJokes.map((chuck, index) => ({
            chuck,
            dad: dadJokes[index],
            combined: combineJokes(chuck, dadJokes[index])
        }));
        
        console.log(`[Service] Successfully created ${pairedJokes.length} joke pairs`);
        
        return pairedJokes;
    } catch (error) {
        console.error('[Service] Error fetching paired jokes:', error);
        throw new Error('Could not fetch paired jokes');
    }
}
