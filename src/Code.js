const MARKER_SPEC = {
  dictionary: 'DICT_4X4_100',
  maxPages: 20,
  cornerBase: { TL: 0, TR: 20, BL: 40, BR: 60 },
  sizePt: 38,
  insetPt: 10,
  quietPt: 6,
  bits: {
    '1':'f065', '2':'ccd2', '3':'66b9', '4':'ab61', '5':'8632', '6':'61d1',
    '7':'3b0d', '8':'0125', '9':'30a9', '10':'066e', '11':'ee58', '12':'f148',
    '13':'d5f0', '14':'db4e', '15':'d9c1', '16':'b99a', '17':'99ff', '18':'93a1',
    '19':'8950', '20':'7974', '21':'4fd4', '22':'332a', '23':'227d', '24':'01b8',
    '25':'6b8e', '26':'531b', '27':'5aab', '28':'dedc', '29':'cb90', '30':'bbea',
    '31':'a84d', '32':'6130', '33':'0f34', '34':'f751', '35':'f6d6', '36':'e78a',
    '37':'fb00', '38':'f209', '39':'e3a5', '40':'e8e7', '41':'d5d7', '42':'cd73',
    '43':'c74d', '44':'db17', '45':'d114', '46':'d2c0', '47':'b49b', '48':'afd1',
    '49':'afec', '50':'ae6b', '51':'aa97', '52':'a2be', '53':'a068', '54':'97fe',
    '55':'9798', '56':'9edb', '57':'9e16', '58':'94ed', '59':'901a', '60':'9820',
    '61':'81e4', '62':'7f5f', '63':'7cbb', '64':'745d', '65':'6c85', '66':'7b93',
    '67':'7ad5', '68':'7a63', '69':'6376', '70':'605e', '71':'4483', '72':'43fb',
    '73':'49a4', '74':'4037', '75':'4854', '76':'35e0', '77':'369d', '78':'26a7',
    '79':'2c2a', '80':'3367'
  }
};

function doGet(e) {
  const p = (e && e.parameter) || {};
  const t = HtmlService.createTemplateFromFile('PrintDoc');
  t.docId = String(p.print || '').trim();
  return t.evaluate().setTitle('Print with Markers');
}

function include_(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

function getMarkerSpec() {
  return MARKER_SPEC;
}

function markerExportDocForPrint(docId) {
  const id = String(docId || '').trim();
  if (!id) throw new Error('No document ID was provided.');
  const file = DriveApp.getFileById(id);
  const blob = file.getAs('application/pdf');
  return {
    ok: true,
    name: file.getName(),
    base64: Utilities.base64Encode(blob.getBytes())
  };
}
