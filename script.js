const SERVER_URL = 'https://ranveerrai.ca/COMP4537/labs/5';

document.addEventListener('DOMContentLoaded', () => {
  const insertBtn = document.getElementById('insert-defaults-btn');
  const queryBtn = document.getElementById('submit-query-btn');
  const sqlTextarea = document.getElementById('sql-query-textarea');
  const responseOutput = document.getElementById('response-output');

  insertBtn.addEventListener('click', handleInsertDefaults);
  queryBtn.addEventListener('click', handleSubmitCustomQuery);


  async function handleInsertDefaults() {
    responseOutput.textContent = 'Sending request to insert 4 patients...';

    try {
      const response = await fetch(`${SERVER_URL}/insert-patients`, {
        method: 'POST',
      });

      const data = await response.json();

      displayResult(data);
    } catch (error) {
      console.error('Error inserting defaults:', error);
      displayResult({ error: 'Failed to connect to server.' });
    }
  }

  async function handleSubmitCustomQuery() {
    const query = sqlTextarea.value.trim(); 

    if (query === '') {
      displayResult({ error: 'Query cannot be empty.' });
      return;
    }

    const upperQuery = query.toUpperCase();

    try {
      if (upperQuery.startsWith('SELECT')) {
        responseOutput.textContent = 'Sending GET request...';

        const encodedQuery = encodeURIComponent(query);

        const response = await fetch(`${SERVER_URL}/api/v1/sql/${encodedQuery}`, {
          method: 'GET',
        });
        const data = await response.json();
        displayResult(data);
      } else if (upperQuery.startsWith('INSERT')) {
        responseOutput.textContent = 'Sending POST request...';

        const response = await fetch(`${SERVER_URL}/sql-query`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sql: query }),
        });
        const data = await response.json();
        displayResult(data);
      } else {
        displayResult({
          error: 'Only SELECT or INSERT queries are allowed.',
        });
      }
    } catch (error) {
      console.error('Error submitting query:', error);
      displayResult({ error: 'Failed to connect to server.' });
    }
  }

  function displayResult(data) {
    responseOutput.textContent = JSON.stringify(data, null, 2);
  }
});