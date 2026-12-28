/* Configure a confirmed, free, individual 90-minute Calendly event here. */
window.TMAcademyBooking = {
  calendlyUrl: 'https://calendly.com/trendmakers/30min',
  durationMinutes: 90,
  eventConfirmed: false,
  bookingFields: [
    {key:'name',required:true,standard:true},
    {key:'corporateEmail',required:true,standard:true},
    {key:'company',required:true},
    {key:'role',required:true},
    {key:'website',required:false},
    {key:'industry',required:false},
    {key:'businessChallenge',required:true}
  ]
};
