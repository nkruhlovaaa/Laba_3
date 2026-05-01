const errorHandler = (err, req, res, next) => {
  // Визначаємо статус-код: або з помилки, або 500 за замовчуванням
  const statusCode = err.status || 500;


  const errorResponse = {
    timestamp: new Date().toISOString(), // Час виникнення помилки
    status: statusCode,                  // Код статусу HTTP 
    message: err.message || "Внутрішня помилка сервера", // Повідомлення 
    path: req.originalUrl                // Шлях (URL), на якому сталася помилка 
  };

  // Логування стеку помилки для розробки 
  console.error(err.stack);

  // У режимі розробки можна додати стек для зручності
  if (process.env.NODE_ENV === 'development') {
    errorResponse.stack = err.stack;
  }

  // Відправляємо відповідь клієнту
  res.status(statusCode).json(errorResponse);
};

module.exports = errorHandler;