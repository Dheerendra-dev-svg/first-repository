// Returns the reports whose name contains the query.
function searchReports(reports, query) {
  return reports.filter((report) => report.name.includes(query))
}

module.exports = { searchReports }
