//main spreadsheet
const ss = SpreadsheetApp.getActiveSpreadsheet();
// const ui = SpreadsheetApp.getUi()

//sub sheets

const TagSheet = ss.getSheetByName('Tag Sheet');

// Cell values

const tagsList = [...new Set(TagSheet.getRange('A2:A').getValues().flat().filter(cell => cell !== ""))]
const startRow = 2
const columnsToClear = [1,2,3,5]

// Endpoints

  let tagsEndpoint = '/tags'
  let tagVendorsEndpoint = '/tag-vendors'
  let tagCategoriesEndpoint = '/tag-categories'


// API key

let apikey = '****'

//ObservePoint API Call
function apiRequest(endpoint, version, token, method, payload) {
  var url = `https://api.observepoint.com/${version}${endpoint}`;
  var options = {
    'method': method,
    'headers': {
      Authorization: token
    },
    'payload': JSON.stringify(payload),
    'contentType': 'application/json'
  };
  if (method.toUpperCase() === 'POST' || method.toUpperCase() === 'PUT' || method.toUpperCase() === 'PATCH') options.payload = JSON.stringify(payload);
  var ret;
  try {
    ret = UrlFetchApp.fetch(url, options);
  } catch (e) {
    throw new Error('error in apiRequest', e);
  }
  var output;
  try {output = JSON.parse(ret);} catch (e) {output = {}};
  return output;
}
