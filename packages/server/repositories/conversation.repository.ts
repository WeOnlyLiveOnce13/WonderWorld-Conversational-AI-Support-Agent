// ----bImplementation Detail ----------------------------
// Conversation-1 -> lastResponseId-1
const conversations = new Map<string, string>();


export const conversationRepository = {
    getLastResponseId(conversationId: string) {
        return conversations.get(conversationId);
    },


    setLastResponseId(conversationId: string, responseId: string): void {
        conversations.set(conversationId, responseId);
    }
}
