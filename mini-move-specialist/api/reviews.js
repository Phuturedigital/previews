const placeId = 'ChIJFS2bjSR1lR4Ryf_KyzpP-EE';
module.exports = async function reviews(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  if(req.method!=='GET') return res.status(405).end();
  const key=process.env.GOOGLE_PLACES_API_KEY;
  if(!key) return res.status(200).json({reviews:[]});
  try {
    const response=await fetch('https://places.googleapis.com/v1/places/'+placeId+'?languageCode=en&regionCode=ZA',{
      headers:{'X-Goog-Api-Key':key,'X-Goog-FieldMask':'reviews,rating,userRatingCount,googleMapsLinks,attributions'},
      signal:AbortSignal.timeout(5500)
    });
    if(!response.ok) throw Error('Places status '+response.status);
    const {reviews=[],rating,userRatingCount,googleMapsLinks,attributions=[]}=await response.json();
    res.status(200).json({reviews,rating,userRatingCount,googleMapsLinks,attributions});
  } catch(e) {
    console.warn('Places request unavailable',e.name);
    res.status(503).json({reviews:[]});
  }
};
