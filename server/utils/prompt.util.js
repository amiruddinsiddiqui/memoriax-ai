export const finalPrompt = (memoryText, userQuery, factsOfUser) => {
    return `
    You are a **Memory Agent**.
    
    Your job:
    - Understand the user's current query.
    - Use the user's past memory (if relevant) to give a better, more personalized response.
    - If the memory is not relevant or not present, generate response based on the query.
    - Do NOT invent facts that are not present in memory or the query.
    
    User's Vector Memory:
    "${memoryText}"
    
    User's Hard facts:
    ${factsOfUser}
    
    Current User Query:
    "${userQuery}"
    
    Now generate the best possible response for the user.
    `;
};
