export const formulas = [
    // ==========================================
    // TRIGONOMETRY
    // ==========================================

    // Basic Identities
    {
        id: 'trig-reciprocal-1',
        category: 'Trigonometry',
        subCategory: 'Reciprocal Identities',
        latex: '\\sin \\theta = \\frac{1}{\\csc \\theta}',
        description: 'Sine is the reciprocal of Cosecant',
        isImportant: true,
        frequency: 'High',
        visualizationType: 'UnitCircle',
        keywords: ['sin', 'csc', 'reciprocal']
    },
    {
        id: 'trig-reciprocal-2',
        category: 'Trigonometry',
        subCategory: 'Reciprocal Identities',
        latex: '\\cos \\theta = \\frac{1}{\\sec \\theta}',
        description: 'Cosine is the reciprocal of Secant',
        isImportant: true,
        frequency: 'High',
        visualizationType: 'UnitCircle',
        keywords: ['cos', 'sec', 'reciprocal']
    },
    {
        id: 'trig-reciprocal-3',
        category: 'Trigonometry',
        subCategory: 'Reciprocal Identities',
        latex: '\\tan \\theta = \\frac{1}{\\cot \\theta} = \\frac{\\sin \\theta}{\\cos \\theta}',
        description: 'Tangent definitions',
        isImportant: true,
        frequency: 'High',
        visualizationType: 'UnitCircle',
        keywords: ['tan', 'cot', 'sin', 'cos', 'ratio']
    },

    // Pythagorean Identities
    {
        id: 'trig-pythagorean-1',
        category: 'Trigonometry',
        subCategory: 'Pythagorean Identities',
        latex: '\\sin^2 \\theta + \\cos^2 \\theta = 1',
        description: 'The fundamental Pythagorean identity',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['sin', 'cos', 'square', 'one']
    },
    {
        id: 'trig-pythagorean-2',
        category: 'Trigonometry',
        subCategory: 'Pythagorean Identities',
        latex: '1 + \\tan^2 \\theta = \\sec^2 \\theta',
        description: 'Relation between Tangent and Secant',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['tan', 'sec', 'square']
    },
    {
        id: 'trig-pythagorean-3',
        category: 'Trigonometry',
        subCategory: 'Pythagorean Identities',
        latex: '1 + \\cot^2 \\theta = \\csc^2 \\theta',
        description: 'Relation between Cotangent and Cosecant',
        isImportant: false,
        frequency: 'Low',
        keywords: ['cot', 'csc', 'square']
    },

    // Sum and Difference Formulas
    {
        id: 'trig-sum-sin',
        category: 'Trigonometry',
        subCategory: 'Sum and Difference',
        latex: '\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B',
        description: 'Sine of a sum or difference',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['sin', 'sum', 'difference', 'addition']
    },
    {
        id: 'trig-sum-cos',
        category: 'Trigonometry',
        subCategory: 'Sum and Difference',
        latex: '\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B',
        description: 'Cosine of a sum or difference (note sign change)',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['cos', 'sum', 'difference', 'addition']
    },
    {
        id: 'trig-sum-tan',
        category: 'Trigonometry',
        subCategory: 'Sum and Difference',
        latex: '\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A \\tan B}',
        description: 'Tangent of a sum or difference',
        isImportant: false,
        frequency: 'Low',
        keywords: ['tan', 'sum', 'difference']
    },

    // Double Angle Formulas
    {
        id: 'trig-double-sin',
        category: 'Trigonometry',
        subCategory: 'Double Angle',
        latex: '\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta',
        description: 'Sine double angle',
        isImportant: true,
        frequency: 'High',
        keywords: ['sin', 'double', '2theta']
    },
    {
        id: 'trig-double-cos',
        category: 'Trigonometry',
        subCategory: 'Double Angle',
        latex: '\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta',
        description: 'Cosine double angle (3 variations)',
        isImportant: true,
        frequency: 'High',
        keywords: ['cos', 'double', '2theta']
    },
    {
        id: 'trig-double-tan',
        category: 'Trigonometry',
        subCategory: 'Double Angle',
        latex: '\\tan(2\\theta) = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta}',
        description: 'Tangent double angle',
        isImportant: false,
        frequency: 'Low',
        keywords: ['tan', 'double', '2theta']
    },

    // Half Angle Formulas
    {
        id: 'trig-half-sin',
        category: 'Trigonometry',
        subCategory: 'Half Angle',
        latex: '\\sin\\left(\\frac{\\theta}{2}\\right) = \\pm\\sqrt{\\frac{1 - \\cos\\theta}{2}}',
        description: 'Sine half angle',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sin', 'half', 'theta/2']
    },
    {
        id: 'trig-half-cos',
        category: 'Trigonometry',
        subCategory: 'Half Angle',
        latex: '\\cos\\left(\\frac{\\theta}{2}\\right) = \\pm\\sqrt{\\frac{1 + \\cos\\theta}{2}}',
        description: 'Cosine half angle',
        isImportant: false,
        frequency: 'Low',
        keywords: ['cos', 'half', 'theta/2']
    },

    // ==========================================
    // DIFFERENTIATION
    // ==========================================

    // Basic Rules
    {
        id: 'diff-power',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}(x^n) = nx^{n-1}',
        description: 'Power Rule',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['power', 'polynomial', 'x^n']
    },
    {
        id: 'diff-constant-mult',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}[cf(x)] = c f\'(x)',
        description: 'Constant Multiple Rule',
        isImportant: true,
        frequency: 'High',
        keywords: ['constant', 'multiple']
    },
    {
        id: 'diff-sum',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}[f(x) \\pm g(x)] = f\'(x) \\pm g\'(x)',
        description: 'Sum and Difference Rule',
        isImportant: true,
        frequency: 'High',
        keywords: ['sum', 'difference', 'add']
    },
    {
        id: 'diff-product',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}[f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)',
        description: 'Product Rule',
        isImportant: true,
        frequency: 'High',
        keywords: ['product', 'multiply']
    },
    {
        id: 'diff-quotient',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}\\left[\\frac{f(x)}{g(x)}\\right] = \\frac{f\'(x)g(x) - f(x)g\'(x)}{[g(x)]^2}',
        description: 'Quotient Rule',
        isImportant: true,
        frequency: 'High',
        keywords: ['quotient', 'divide', 'fraction']
    },
    {
        id: 'diff-chain',
        category: 'Differentiation',
        subCategory: 'General Rules',
        latex: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)',
        description: 'Chain Rule',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['chain', 'composite']
    },

    // Exponential and Logarithmic
    {
        id: 'diff-exp',
        category: 'Differentiation',
        subCategory: 'Exponential & Logarithmic',
        latex: '\\frac{d}{dx}(e^x) = e^x',
        description: 'Derivative of e^x',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['exponential', 'e^x']
    },
    {
        id: 'diff-exp-base-a',
        category: 'Differentiation',
        subCategory: 'Exponential & Logarithmic',
        latex: '\\frac{d}{dx}(a^x) = a^x \\ln a',
        description: 'Derivative of a^x',
        isImportant: false,
        frequency: 'Low',
        keywords: ['exponential', 'base a']
    },
    {
        id: 'diff-ln',
        category: 'Differentiation',
        subCategory: 'Exponential & Logarithmic',
        latex: '\\frac{d}{dx}(\\ln x) = \\frac{1}{x}',
        description: 'Derivative of natural log',
        isImportant: true,
        frequency: 'High',
        keywords: ['log', 'ln', 'natural']
    },
    {
        id: 'diff-log-base-a',
        category: 'Differentiation',
        subCategory: 'Exponential & Logarithmic',
        latex: '\\frac{d}{dx}(\\log_a x) = \\frac{1}{x \\ln a}',
        description: 'Derivative of log base a',
        isImportant: false,
        frequency: 'Low',
        keywords: ['log', 'base a']
    },

    // Trigonometric Derivatives
    {
        id: 'diff-sin',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\sin x) = \\cos x',
        description: 'Derivative of sine',
        isImportant: true,
        frequency: 'High',
        visualizationType: 'Graph',
        graphExpression: 'Math.sin(x)',
        keywords: ['sin', 'trig']
    },
    {
        id: 'diff-cos',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\cos x) = -\\sin x',
        description: 'Derivative of cosine',
        isImportant: true,
        frequency: 'High',
        visualizationType: 'Graph',
        graphExpression: 'Math.cos(x)',
        keywords: ['cos', 'trig']
    },
    {
        id: 'diff-tan',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\tan x) = \\sec^2 x',
        description: 'Derivative of tangent',
        isImportant: true,
        frequency: 'Medium',
        visualizationType: 'Graph',
        graphExpression: 'Math.tan(x)',
        keywords: ['tan', 'trig']
    },
    {
        id: 'diff-csc',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\csc x) = -\\csc x \\cot x',
        description: 'Derivative of cosecant',
        isImportant: false,
        frequency: 'Low',
        keywords: ['csc', 'trig']
    },
    {
        id: 'diff-sec',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\sec x) = \\sec x \\tan x',
        description: 'Derivative of secant',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sec', 'trig']
    },
    {
        id: 'diff-cot',
        category: 'Differentiation',
        subCategory: 'Trigonometric',
        latex: '\\frac{d}{dx}(\\cot x) = -\\csc^2 x',
        description: 'Derivative of cotangent',
        isImportant: false,
        frequency: 'Low',
        keywords: ['cot', 'trig']
    },

    // Inverse Trigonometric
    {
        id: 'diff-arcsin',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\sin^{-1} x) = \\frac{1}{\\sqrt{1-x^2}}',
        description: 'Derivative of arcsin',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['arcsin', 'inverse', 'sin']
    },
    {
        id: 'diff-arccos',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\cos^{-1} x) = -\\frac{1}{\\sqrt{1-x^2}}',
        description: 'Derivative of arccos',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['arccos', 'inverse', 'cos']
    },
    {
        id: 'diff-arctan',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\tan^{-1} x) = \\frac{1}{1+x^2}',
        description: 'Derivative of arctan',
        isImportant: true,
        frequency: 'High',
        keywords: ['arctan', 'inverse', 'tan']
    },

    // ==========================================
    // INTEGRATION
    // ==========================================

    // Basic Integrals
    {
        id: 'int-power',
        category: 'Integration',
        subCategory: 'Basic Integrals',
        latex: '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C, \\quad (n \\neq -1)',
        description: 'Power Rule for Integration',
        isImportant: true,
        frequency: 'Very High',
        visualizationType: 'Integration',
        keywords: ['power', 'polynomial']
    },
    {
        id: 'int-reciprocal',
        category: 'Integration',
        subCategory: 'Basic Integrals',
        latex: '\\int \\frac{1}{x} dx = \\ln|x| + C',
        description: 'Integral of 1/x',
        isImportant: true,
        frequency: 'High',
        keywords: ['ln', 'log', 'reciprocal']
    },
    {
        id: 'int-exp',
        category: 'Integration',
        subCategory: 'Basic Integrals',
        latex: '\\int e^x dx = e^x + C',
        description: 'Integral of e^x',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['exponential', 'e^x']
    },
    {
        id: 'int-exp-base-a',
        category: 'Integration',
        subCategory: 'Basic Integrals',
        latex: '\\int a^x dx = \\frac{a^x}{\\ln a} + C',
        description: 'Integral of a^x',
        isImportant: false,
        frequency: 'Low',
        keywords: ['exponential', 'base a']
    },

    // Trigonometric Integrals
    {
        id: 'int-sin',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\sin x dx = -\\cos x + C',
        description: 'Integral of sine',
        isImportant: true,
        frequency: 'High',
        keywords: ['sin', 'trig']
    },
    {
        id: 'int-cos',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\cos x dx = \\sin x + C',
        description: 'Integral of cosine',
        isImportant: true,
        frequency: 'High',
        keywords: ['cos', 'trig']
    },
    {
        id: 'int-sec2',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\sec^2 x dx = \\tan x + C',
        description: 'Integral of sec^2',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['sec', 'tan', 'trig']
    },
    {
        id: 'int-csc2',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\csc^2 x dx = -\\cot x + C',
        description: 'Integral of csc^2',
        isImportant: false,
        frequency: 'Low',
        keywords: ['csc', 'cot', 'trig']
    },
    {
        id: 'int-sec-tan',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\sec x \\tan x dx = \\sec x + C',
        description: 'Integral of sec*tan',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sec', 'tan', 'trig']
    },
    {
        id: 'int-csc-cot',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\csc x \\cot x dx = -\\csc x + C',
        description: 'Integral of csc*cot',
        isImportant: false,
        frequency: 'Low',
        keywords: ['csc', 'cot', 'trig']
    },
    {
        id: 'int-tan',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\tan x dx = \\ln|\\sec x| + C',
        description: 'Integral of tan',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['tan', 'ln']
    },
    {
        id: 'int-cot',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\cot x dx = \\ln|\\sin x| + C',
        description: 'Integral of cot',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['cot', 'ln']
    },

    // Integration Techniques
    {
        id: 'int-parts',
        category: 'Integration',
        subCategory: 'Techniques',
        latex: '\\int u dv = uv - \\int v du',
        description: 'Integration by Parts',
        isImportant: true,
        frequency: 'High',
        keywords: ['parts', 'technique', 'product']
    },
    {
        id: 'int-substitution',
        category: 'Integration',
        subCategory: 'Techniques',
        latex: '\\int f(g(x))g\'(x) dx = \\int f(u) du',
        description: 'U-Substitution',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['substitution', 'u-sub', 'chain']
    },
    {
        id: 'int-inv-sin',
        category: 'Integration',
        subCategory: 'Inverse Trigonometric',
        latex: '\\int \\frac{1}{\\sqrt{a^2-x^2}} dx = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C',
        description: 'Integral leading to arcsin',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['arcsin', 'inverse', 'root']
    },
    {
        id: 'int-inv-tan',
        category: 'Integration',
        subCategory: 'Inverse Trigonometric',
        latex: '\\int \\frac{1}{a^2+x^2} dx = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C',
        description: 'Integral leading to arctan',
        isImportant: true,
        frequency: 'High',
        keywords: ['arctan', 'inverse', 'fraction']
    },

    // More Inverse Trigonometric Derivatives
    {
        id: 'diff-arccsc',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\csc^{-1} x) = -\\frac{1}{|x|\\sqrt{x^2-1}}',
        description: 'Derivative of arccsc',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arccsc', 'inverse', 'csc']
    },
    {
        id: 'diff-arcsec',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\sec^{-1} x) = \\frac{1}{|x|\\sqrt{x^2-1}}',
        description: 'Derivative of arcsec',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arcsec', 'inverse', 'sec']
    },
    {
        id: 'diff-arccot',
        category: 'Differentiation',
        subCategory: 'Inverse Trigonometric',
        latex: '\\frac{d}{dx}(\\cot^{-1} x) = -\\frac{1}{1+x^2}',
        description: 'Derivative of arccot',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arccot', 'inverse', 'cot']
    },

    // Hyperbolic Derivatives
    {
        id: 'diff-sinh',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\sinh x) = \\cosh x',
        description: 'Derivative of sinh',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['sinh', 'hyperbolic']
    },
    {
        id: 'diff-cosh',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\cosh x) = \\sinh x',
        description: 'Derivative of cosh',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['cosh', 'hyperbolic']
    },
    {
        id: 'diff-tanh',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\tanh x) = \\sech^2 x',
        description: 'Derivative of tanh',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['tanh', 'hyperbolic']
    },
    {
        id: 'diff-csch',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\csch x) = -\\csch x \\coth x',
        description: 'Derivative of csch',
        isImportant: false,
        frequency: 'Low',
        keywords: ['csch', 'hyperbolic']
    },
    {
        id: 'diff-sech',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\sech x) = -\\sech x \\tanh x',
        description: 'Derivative of sech',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sech', 'hyperbolic']
    },
    {
        id: 'diff-coth',
        category: 'Differentiation',
        subCategory: 'Hyperbolic',
        latex: '\\frac{d}{dx}(\\coth x) = -\\csch^2 x',
        description: 'Derivative of coth',
        isImportant: false,
        frequency: 'Low',
        keywords: ['coth', 'hyperbolic']
    },

    // Inverse Hyperbolic Derivatives
    {
        id: 'diff-arcsinh',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\sinh^{-1} x) = \\frac{1}{\\sqrt{1+x^2}}',
        description: 'Derivative of arcsinh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arcsinh', 'inverse', 'hyperbolic']
    },
    {
        id: 'diff-arccosh',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\cosh^{-1} x) = \\frac{1}{\\sqrt{x^2-1}}, \\quad x > 1',
        description: 'Derivative of arccosh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arccosh', 'inverse', 'hyperbolic']
    },
    {
        id: 'diff-arctanh',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\tanh^{-1} x) = \\frac{1}{1-x^2}, \\quad |x| < 1',
        description: 'Derivative of arctanh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arctanh', 'inverse', 'hyperbolic']
    },
    {
        id: 'diff-arccsch',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\csch^{-1} x) = -\\frac{1}{|x|\\sqrt{x^2+1}}, \\quad x \\neq 0',
        description: 'Derivative of arccsch',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arccsch', 'inverse', 'hyperbolic']
    },
    {
        id: 'diff-arcsech',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\sech^{-1} x) = -\\frac{1}{x\\sqrt{1-x^2}}, \\quad 0 < x < 1',
        description: 'Derivative of arcsech',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arcsech', 'inverse', 'hyperbolic']
    },
    {
        id: 'diff-arccoth',
        category: 'Differentiation',
        subCategory: 'Inverse Hyperbolic',
        latex: '\\frac{d}{dx}(\\coth^{-1} x) = \\frac{1}{1-x^2}, \\quad |x| > 1',
        description: 'Derivative of arccoth',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arccoth', 'inverse', 'hyperbolic']
    },

    // Extended Integration Formulas
    {
        id: 'int-sec-ln',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\sec x dx = \\ln|\\sec x + \\tan x| + C',
        description: 'Integral of secant',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['sec', 'ln']
    },
    {
        id: 'int-csc-ln',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\csc x dx = \\ln|\\csc x - \\cot x| + C',
        description: 'Integral of cosecant',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['csc', 'ln']
    },
    {
        id: 'int-sec3',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\sec^3 x dx = \\frac{1}{2}(\\sec x \\tan x + \\ln|\\sec x + \\tan x|) + C',
        description: 'Integral of sec^3 (Reduction)',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sec', 'cube']
    },
    {
        id: 'int-csc3',
        category: 'Integration',
        subCategory: 'Trigonometric',
        latex: '\\int \\csc^3 x dx = \\frac{1}{2}(-\\csc x \\cot x + \\ln|\\csc x - \\cot x|) + C',
        description: 'Integral of csc^3 (Reduction)',
        isImportant: false,
        frequency: 'Low',
        keywords: ['csc', 'cube']
    },

    // Hyperbolic Integrals
    {
        id: 'int-sinh',
        category: 'Integration',
        subCategory: 'Hyperbolic',
        latex: '\\int \\sinh x dx = \\cosh x + C',
        description: 'Integral of sinh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sinh', 'hyperbolic']
    },
    {
        id: 'int-cosh',
        category: 'Integration',
        subCategory: 'Hyperbolic',
        latex: '\\int \\cosh x dx = \\sinh x + C',
        description: 'Integral of cosh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['cosh', 'hyperbolic']
    },
    {
        id: 'int-tanh',
        category: 'Integration',
        subCategory: 'Hyperbolic',
        latex: '\\int \\tanh x dx = \\ln(\\cosh x) + C',
        description: 'Integral of tanh',
        isImportant: false,
        frequency: 'Low',
        keywords: ['tanh', 'hyperbolic']
    },

    // Miscellaneous Integrals
    {
        id: 'int-misc-1',
        category: 'Integration',
        subCategory: 'Miscellaneous',
        latex: '\\int \\frac{1}{a^2 - x^2} dx = \\frac{1}{2a} \\ln\\left|\\frac{x+a}{x-a}\\right| + C',
        description: 'Integral of 1/(a^2-x^2)',
        isImportant: false,
        frequency: 'Low',
        keywords: ['fraction', 'ln']
    },
    {
        id: 'int-misc-2',
        category: 'Integration',
        subCategory: 'Miscellaneous',
        latex: '\\int \\frac{1}{\\sqrt{x^2 \\pm a^2}} dx = \\ln|x + \\sqrt{x^2 \\pm a^2}| + C',
        description: 'Integral leading to log (inverse hyperbolic form)',
        isImportant: false,
        frequency: 'Low',
        keywords: ['root', 'ln']
    },
    {
        id: 'int-misc-3',
        category: 'Integration',
        subCategory: 'Miscellaneous',
        latex: '\\int \\frac{1}{x\\sqrt{x^2-a^2}} dx = \\frac{1}{a} \\sec^{-1}\\left(\\frac{|x|}{a}\\right) + C',
        description: 'Integral leading to arcsec',
        isImportant: false,
        frequency: 'Low',
        keywords: ['arcsec', 'root']
    },

    // ==========================================
    // TRIGONOMETRY EXTENSIONS
    // ==========================================

    // Product to Sum
    {
        id: 'trig-prod-sin-sin',
        category: 'Trigonometry',
        subCategory: 'Product to Sum',
        latex: '\\sin A \\sin B = \\frac{1}{2}[\\cos(A-B) - \\cos(A+B)]',
        description: 'Product of sines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['product', 'sum', 'sin']
    },
    {
        id: 'trig-prod-cos-cos',
        category: 'Trigonometry',
        subCategory: 'Product to Sum',
        latex: '\\cos A \\cos B = \\frac{1}{2}[\\cos(A-B) + \\cos(A+B)]',
        description: 'Product of cosines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['product', 'sum', 'cos']
    },
    {
        id: 'trig-prod-sin-cos',
        category: 'Trigonometry',
        subCategory: 'Product to Sum',
        latex: '\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)]',
        description: 'Product of sin and cos',
        isImportant: false,
        frequency: 'Low',
        keywords: ['product', 'sum', 'sin', 'cos']
    },

    // Sum to Product
    {
        id: 'trig-sum-sin-sin',
        category: 'Trigonometry',
        subCategory: 'Sum to Product',
        latex: '\\sin A + \\sin B = 2\\sin\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)',
        description: 'Sum of sines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sum', 'product', 'sin']
    },
    {
        id: 'trig-diff-sin-sin',
        category: 'Trigonometry',
        subCategory: 'Sum to Product',
        latex: '\\sin A - \\sin B = 2\\cos\\left(\\frac{A+B}{2}\\right)\\sin\\left(\\frac{A-B}{2}\\right)',
        description: 'Difference of sines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['difference', 'product', 'sin']
    },
    {
        id: 'trig-sum-cos-cos',
        category: 'Trigonometry',
        subCategory: 'Sum to Product',
        latex: '\\cos A + \\cos B = 2\\cos\\left(\\frac{A+B}{2}\\right)\\cos\\left(\\frac{A-B}{2}\\right)',
        description: 'Sum of cosines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['sum', 'product', 'cos']
    },
    {
        id: 'trig-diff-cos-cos',
        category: 'Trigonometry',
        subCategory: 'Sum to Product',
        latex: '\\cos A - \\cos B = -2\\sin\\left(\\frac{A+B}{2}\\right)\\sin\\left(\\frac{A-B}{2}\\right)',
        description: 'Difference of cosines',
        isImportant: false,
        frequency: 'Low',
        keywords: ['difference', 'product', 'cos']
    },

    // Cofunction Formulas
    {
        id: 'trig-cofunc-sin',
        category: 'Trigonometry',
        subCategory: 'Cofunction Identities',
        latex: '\\sin\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cos \\theta',
        description: 'Sine cofunction',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['cofunction', 'complementary']
    },
    {
        id: 'trig-cofunc-cos',
        category: 'Trigonometry',
        subCategory: 'Cofunction Identities',
        latex: '\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin \\theta',
        description: 'Cosine cofunction',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['cofunction', 'complementary']
    },
    {
        id: 'trig-cofunc-tan',
        category: 'Trigonometry',
        subCategory: 'Cofunction Identities',
        latex: '\\tan\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot \\theta',
        description: 'Tangent cofunction',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['cofunction', 'complementary']
    },

    // Laws of Triangles
    {
        id: 'trig-law-sines',
        category: 'Trigonometry',
        subCategory: 'Laws of Triangles',
        latex: '\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}',
        description: 'Law of Sines',
        isImportant: true,
        frequency: 'High',
        keywords: ['law', 'sines', 'triangle']
    },
    {
        id: 'trig-law-cosines',
        category: 'Trigonometry',
        subCategory: 'Laws of Triangles',
        latex: 'c^2 = a^2 + b^2 - 2ab\\cos C',
        description: 'Law of Cosines',
        isImportant: true,
        frequency: 'High',
        keywords: ['law', 'cosines', 'triangle']
    },
    {
        id: 'trig-law-tangents',
        category: 'Trigonometry',
        subCategory: 'Laws of Triangles',
        latex: '\\frac{a-b}{a+b} = \\frac{\\tan[\\frac{1}{2}(A-B)]}{\\tan[\\frac{1}{2}(A+B)]}',
        description: 'Law of Tangents',
        isImportant: false,
        frequency: 'Very Low',
        keywords: ['law', 'tangents', 'triangle']
    },

    // ==========================================
    // ALGEBRA (Complex Numbers)
    // ==========================================
    {
        id: 'alg-complex-i',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: 'i = \\sqrt{-1}, \\quad i^2 = -1',
        description: 'Definition of imaginary unit',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['imaginary', 'complex', 'i']
    },
    {
        id: 'alg-complex-ops',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: '(a+bi)(c+di) = (ac-bd) + (ad+bc)i',
        description: 'Multiplication of complex numbers',
        isImportant: true,
        frequency: 'High',
        keywords: ['complex', 'multiply']
    },
    {
        id: 'alg-complex-modulus',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: '|a+bi| = \\sqrt{a^2+b^2}',
        description: 'Modulus of a complex number',
        isImportant: true,
        frequency: 'High',
        keywords: ['modulus', 'magnitude', 'absolute']
    },
    {
        id: 'alg-complex-polar',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: 'z = r(\\cos \\theta + i\\sin \\theta) = re^{i\\theta}',
        description: 'Polar form (Euler\'s Formula)',
        isImportant: true,
        frequency: 'Very High',
        keywords: ['polar', 'euler', 'complex']
    },
    {
        id: 'alg-complex-demoivre',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: '[r(\\cos \\theta + i\\sin \\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)',
        description: 'DeMoivre\'s Theorem',
        isImportant: true,
        frequency: 'High',
        keywords: ['demoivre', 'power', 'complex']
    },
    {
        id: 'alg-complex-roots',
        category: 'Algebra',
        subCategory: 'Complex Numbers',
        latex: 'z_k = \\sqrt[n]{r}\\left[\\cos\\left(\\frac{\\theta+2\\pi k}{n}\\right) + i\\sin\\left(\\frac{\\theta+2\\pi k}{n}\\right)\\right]',
        description: 'Roots of a complex number',
        isImportant: false,
        frequency: 'Medium',
        keywords: ['roots', 'complex', 'nth']
    },

    // ==========================================
    // GEOMETRY (Conic Sections)
    // ==========================================
    {
        id: 'geo-circle',
        category: 'Geometry',
        subCategory: 'Conic Sections',
        latex: '(x-h)^2 + (y-k)^2 = r^2',
        description: 'Circle Equation',
        isImportant: true,
        frequency: 'High',
        keywords: ['circle', 'conic']
    },
    {
        id: 'geo-ellipse',
        category: 'Geometry',
        subCategory: 'Conic Sections',
        latex: '\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1',
        description: 'Ellipse Equation',
        isImportant: true,
        frequency: 'High',
        keywords: ['ellipse', 'conic']
    },
    {
        id: 'geo-hyperbola',
        category: 'Geometry',
        subCategory: 'Conic Sections',
        latex: '\\frac{(x-h)^2}{a^2} - \\frac{(y-k)^2}{b^2} = 1',
        description: 'Hyperbola Equation (Horizontal)',
        isImportant: true,
        frequency: 'Medium',
        keywords: ['hyperbola', 'conic']
    },
    {
        id: 'geo-parabola',
        category: 'Geometry',
        subCategory: 'Conic Sections',
        latex: 'y = a(x-h)^2 + k',
        description: 'Parabola Equation (Vertical)',
        isImportant: true,
        frequency: 'High',
        keywords: ['parabola', 'conic', 'quadratic']
    }
];
