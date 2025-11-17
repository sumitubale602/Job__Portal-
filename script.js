document.getElementById('job-form').addEventListener('submit', function (event) {
    event.preventDefault();
    let query = document.getElementById('query').value;
    let country = document.getElementById('country').value;
    fetchJob(query, country)

});


const fetchJob = async (query, country) => {

    let queryParam = query.trim() === '' ? 'developer job in pune' : query;
    queryParam = queryParam.replace(/\s+/g, '%20');
    let countryParam = country.trim() === '' ? 'india' : country;

    const url = `https://jsearch.p.rapidapi.com/search?query=${queryParam}&page3=&num_pages=3&country=${countryParam}&date_posted=all`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '1438076ee5mshfffe0e66ffff623p1e28dbjsn5cbe6186c4ee',
            'x-rapidapi-host': 'jsearch.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        const resultArray = result.data;

        let output = `<h2>Job Result</h2>`;
        resultArray.map((job)=>{
            output += `<div class="job-card">
                <h3>${job.job_title}</h3>
                <p><strong>Location:</strong> ${job.job_city}, ${job.job_country} </p>
                <p><strong>Posted:</strong>${job.job_posted_at_datetime_utc}</p>
                <a href="${job.job_apply_link}" target="_blank">Apply Here</a>
            </div>`;

            document.getElementById('job-result').innerHTML = output;
        })
    } catch (error) {
        console.error(error);
    }
}