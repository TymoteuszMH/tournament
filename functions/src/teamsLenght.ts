import * as admin from 'firebase-admin';
import { CallableRequest, HttpsError } from 'firebase-functions/https';

interface GetTeamsLengthData {
  docId: string;
}

export const getTeamsLength = async (request: CallableRequest<GetTeamsLengthData>) => {

  const { docId } = request.data;

  if (!docId) {
    throw new HttpsError(
      'invalid-argument',
      'Brakujące parametry: docId, collectionPath lub fieldName.'
    );
  }

  try {
    const docRef = admin.firestore().collection("teams").doc(docId);
    const doc = await docRef.get();

    if (!doc.exists) {
      throw new HttpsError('not-found', 'Dokument nie istnieje.');
    }

    const docData = doc.data();
    const teams = docData ? docData['teams'] : null;

    return {
      length: Array.isArray(teams) ? teams.length : 0,
      exists: Array.isArray(teams)
    };

  } catch (error) {
    console.error("Błąd publicznego pobierania długości:", error);
    throw new HttpsError('internal', 'Wystąpił błąd serwera.');
  }
};