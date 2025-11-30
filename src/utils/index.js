export const createPageUrl = (page) => {
  switch (page) {
    case 'Reports':
      return '/';
    case 'CreateReport':
      return '/create-report';
    case 'ReportView':
      return '/report-view';
    default:
      return '/';
  }
};