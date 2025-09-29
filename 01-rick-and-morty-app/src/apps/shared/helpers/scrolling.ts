type ScrollingStatus = {
  status: 'enable' | 'disable';
};

export default function scrolling({ status }: ScrollingStatus): void {
  switch (status) {
    case 'disable':
      document.getElementsByTagName('body').item(0)!.style.overflow = 'hidden';
      break;
    case 'enable':
      document.getElementsByTagName('body').item(0)!.style.overflowY = 'auto';
      break;
    default:
      document.getElementsByTagName('body').item(0)!.style.overflowY = 'auto';
      break;
  }
}
