// export async function client(url, method, body = {}) {
//   const options = {
//     method: method,
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   };

//   if (method === 'POST') {
//     options.body = JSON.stringify(body);
//   }

//   let data;
//   try {
//     const response = await window.fetch(url, options);
//     data = await response.json();
//     if (response.ok) {
//       return {
//         status: response.status,
//         headers: response.headers,
//         url: response.url,
//         data,
//       };
//     }
//     throw new Error(response.statusText);
//   } catch (err) {
//     return Promise.reject(err.message ? err.message : data);
//   }
// }

// Я решила написать практически универсальный client.js, не только для взаимодействия с MockServiceWorker
export async function client(url, method, body = {}) {
  const options = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (['POST', 'PUT', 'PATCH'].includes(method) && body && Object.keys(body).length > 0) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await window.fetch(url, options);

    if (!response.ok) {
      let errorData;
      const contentType = response.headers.get('content-type');

      try {
        if (contentType && contentType.includes('application/json')) {
          errorData = await response.json();
        } else {
          const textError = await response.text();
          errorData = { message: textError };
        }
      // eslint-disable-next-line no-unused-vars
      } catch (parseError) {
        errorData = { message: response.statusText };
      }

      const error = new Error(errorData.message || errorData.error || response.statusText);
      error.status = response.status;
      error.statusText = response.statusText;
      error.data = errorData;
      error.url = response.url;

      throw error;
    }

    // ====== УЛУЧШЕННАЯ ОБРАБОТКА УСПЕШНОГО ОТВЕТА ======

    // Проверяем, есть ли вообще тело ответа
    // 204 No Content, 205 Reset Content - статусы без тела
    if (response.status === 204 || response.status === 205) {
      return {
        status: response.status,
        headers: response.headers,
        url: response.url,
        data: null, // Явно указываем, что данных нет
      };
    }

    const contentType = response.headers.get('content-type');

    let data;

    try {
      if (contentType?.includes('application/json')) {
        data = await response.json();
      } else if (contentType?.includes('text/')) {
        // text/plain, text/html и т.д.
        data = await response.text();
      } else {
        // Для других типов (image/*, application/pdf и т.д.)
        // можно добавить обработку blob
        data = await response.text(); // По умолчанию как текст
      }
    } catch (parseError) {
      // Если не получилось распарсить (битый JSON, пустое тело и т.д.)
      console.warn('Не удалось распарсить тело ответа:', parseError);
      data = null;
    }

    return {
      status: response.status,
      headers: response.headers,
      url: response.url,
      data: data,
    };
  } catch (err) {
    if (err.status) {
      return Promise.reject(err);
    }

    const networkError = new Error('Ошибка сети: ' + err.message);
    networkError.isNetworkError = true;
    networkError.originalError = err;

    return Promise.reject(networkError);
  }
}

// client.get = (url) => client(url, 'GET');
// client.post = (url, body) => client(url, 'POST', body);
// client.put = (url, body) => client(url, 'PUT', body);
// client.patch = (url, body) => client(url, 'PATCH', body);
// client.delete = (url) => client(url, 'DELETE');

client.get = (url) => client(url, 'GET');
client.post = (url, body) => client(url, 'POST', body);
