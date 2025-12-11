import {
  getFirestore,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  collection,
  documentId,
  query,
  where,
} from "firebase/firestore";


const db = getFirestore();

export async function getGamesCollection() {
  try {
    const gamesCol = collection(db, "games");
    const gameSnapshot = await getDocs(gamesCol);

    const gamesList = gameSnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        description: data.description,
        cover: data.cover,
        player_count: data.player_count,
        duration: data.duration,
      };
    });

    return gamesList;
  } catch (error) {
    console.error(
      "Error fetching games collectiodn: ",
      error.message,
      error.code,
    );
    throw new Error("Failed to fetch games collection");
  }
}

export async function getGameById(id) {
  const ref = doc(db, "games", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    id: snap.id,
    name: data.name,
    description: data.description,
    cover: data.cover,
    player_count: data.player_count,
    duration: data.duration,
  };
}


export async function createGame(data) {
  const gamesCol = collection(db, "games");
  const payload = {
    name: data.name ?? "",
    description: data.description ?? "",
    cover: data.cover ?? "",
    player_count: data.player_count ?? null,
    duration: data.duration ?? null,
  };
  const docRef = await addDoc(gamesCol, payload);
  return docRef.id;
}



export async function updateGame(id, data) {
  const gameRef = doc(db, "games", id);
  const payload = {
    name: data.name ?? "",
    description: data.description ?? "",
    cover: data.cover ?? "",
    player_count: data.player_count ?? null,
    duration: data.duration ?? null,
  };
  await updateDoc(gameRef, payload);
}


export async function deleteGame(id) {
  const gameRef = doc(db, "games", id);
  await deleteDoc(gameRef);
}
