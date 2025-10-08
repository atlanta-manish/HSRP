export function formatTicketDate(input) {
    const date = new Date(input.replace(' ', 'T'));

    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const datePart = date.toLocaleDateString('en-US', options);

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${date.getDate()} ${date.toLocaleString('en-US', { month: 'long' })} ${date.getFullYear()} ${hours}:${minutes} ${ampm}`;
}
