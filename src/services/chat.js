import { collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "./firestore";

const CHAT_COLLECTION = "chat";
const MESSAGES_LIMIT = 100;


export async function sendMessage({ name, text, userId }) {
  try {
    const messageRef = await addDoc(collection(db, CHAT_COLLECTION), {
      name,
      text,
      userId,
      created_at: serverTimestamp()
    });
    return messageRef;
  } catch (error) {
    console.error("Error al enviar mensaje:", error);
    throw error;
  }
}


export function getMessages(callback) {
  const messagesQuery = query(
    collection(db, CHAT_COLLECTION),
    orderBy("created_at", "desc"),
    limit(MESSAGES_LIMIT)
  );

  const unsubscribe = onSnapshot(messagesQuery, (snapshot) => {
    const messages = [];
    snapshot.forEach((doc) => {
      messages.push({
        id: doc.id,
        ...doc.data()
      });
    });
    callback(messages.reverse()); 
  });

  return unsubscribe;
}