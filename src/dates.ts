export function toKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
};

export function getDaysInMonth(year : number, month: number): string[] {
    const lastDay = new Date(year, month + 1, 0).getDate();
    const days: string[] = [];
    for (let i = 1; i <= lastDay; i++) {
      days.push(toKey(new Date(year, month, i)));
    }
    return days;
}

export function getMonthName(year: number, month: number): string {
  const names = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return names[month] + " " + year;
}