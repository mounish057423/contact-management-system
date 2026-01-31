const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length >= 10;
};

const validateContactInput = (req, res, next) => {
  const { name, email, phone, company, tags, notes } = req.body;

  // For POST requests, validate required fields
  if (req.method === 'POST') {
    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: { name: 'Name is required' }
      });
    }

    if (!email || !validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: { email: 'Valid email is required' }
      });
    }

    if (!phone || !validatePhone(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: { phone: 'Phone must contain at least 10 digits' }
      });
    }
  }

  // For PATCH/PUT requests, validate only provided fields
  if (email && !validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: { email: 'Valid email is required' }
    });
  }

  if (phone && !validatePhone(phone)) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: { phone: 'Phone must contain at least 10 digits' }
    });
  }

  if (name !== undefined && name.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: { name: 'Name cannot be empty' }
    });
  }

  next();
};

export { validateContactInput, validateEmail, validatePhone };
