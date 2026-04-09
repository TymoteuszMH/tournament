import * as admin from 'firebase-admin';
import * as ExcelJS from 'exceljs';
import { CallableRequest, HttpsError } from 'firebase-functions/https';
import { Tournament } from './interfaces/Tournament';

interface GetTeamsLengthData {
  docId: string;
}

export const getTournamentExcel = async (request: CallableRequest<GetTeamsLengthData>) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Musisz być zalogowany.');
  }

  const { docId } = request.data;

  if (!docId) {
    throw new HttpsError(
      'invalid-argument',
      'Brakujące parametry: docId.'
    );
  }

  try {
    const docRef = admin.firestore().collection("teams").doc(docId);
    const doc = await docRef.get();

    if (!doc.exists) {
      throw new HttpsError('not-found', 'Dokument nie istnieje.');
    }

    const data: Tournament = doc.data() as Tournament;

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(data.title);

    worksheet.columns = [
      { key: 'nick', width: 30 },
      { key: 'email', width: 35 },
      { key: 'captain', width: 15 }
    ];

    data.teams.forEach((team) => {
      const teamHeaderRow = worksheet.addRow([`Drużyna: ${team.teamName}`]);
      teamHeaderRow.font = { bold: true, size: 14 };
      worksheet.mergeCells(teamHeaderRow.number, 1, teamHeaderRow.number, 3); // Scalamy 3 kolumny

      const headerRow = worksheet.addRow(['Nazwa', 'Email', 'Kapitan?']);
      headerRow.font = { bold: true };
      headerRow.eachCell((cell) => {
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFE0E0E0' }
        };
      });

      team.players.forEach((player) => {
        worksheet.addRow({
          nick: player.nick,
          email: player.email,
          captain: player.captain ? 'T' : 'N'
        });
      });

      worksheet.addRow([]);
    });

    const buffer = await workbook.xlsx.writeBuffer();

    return {
      filename: `Turniej_${data.title.replace(/\s+/g, '_')}.xlsx`,
      content: Buffer.from(buffer).toString('base64')
    };

  } catch (error) {
    console.error('Export Error:', error);
    if (error instanceof HttpsError) throw error;
    throw new HttpsError('internal', 'Błąd podczas generowania pliku Excel.');
  }
};
