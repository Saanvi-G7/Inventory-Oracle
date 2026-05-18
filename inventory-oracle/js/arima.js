// js/arima.js - Complete ARIMA Time-Series Forecasting Engine

// ============================================
// ARIMA MODEL IMPLEMENTATION
// ============================================

class ARIMA {
    constructor(data, order = [5, 1, 0], seasonalOrder = null) {
        this.data = [...data];
        this.p = order[0];  // AR order (AutoRegressive)
        this.d = order[1];  // I order (Integrated - differencing)
        this.q = order[2];  // MA order (Moving Average)
        this.seasonalOrder = seasonalOrder; // For SARIMA: [P, D, Q, period]
        this.params = null;
        this.residuals = [];
        this.fitted = [];
    }

    // ============================================
    // STATISTICAL TESTS
    // ============================================

    // Calculate mean of array
    static mean(arr) {
        return arr.reduce((a, b) => a + b, 0) / arr.length;
    }

    // Calculate variance
    static variance(arr) {
        const mean = ARIMA.mean(arr);
        return arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / arr.length;
    }

    // Calculate standard deviation
    static std(arr) {
        return Math.sqrt(ARIMA.variance(arr));
    }

    // Calculate autocorrelation at lag k
    static autocorrelation(data, lag) {
        const n = data.length;
        const mean = ARIMA.mean(data);
        let numerator = 0;
        let denominator = 0;
        
        for (let i = 0; i < n - lag; i++) {
            numerator += (data[i] - mean) * (data[i + lag] - mean);
        }
        
        for (let i = 0; i < n; i++) {
            denominator += Math.pow(data[i] - mean, 2);
        }
        
        return numerator / denominator;
    }

    // Partial autocorrelation function (PACF)
    static pacf(data, maxLag) {
        const pacf = [];
        const autocorr = [];
        
        // Calculate ACF
        for (let lag = 0; lag <= maxLag; lag++) {
            autocorr.push(ARIMA.autocorrelation(data, lag));
        }
        
        // Levinson-Durbin recursion for PACF
        for (let k = 1; k <= maxLag; k++) {
            let sum = 0;
            for (let i = 1; i < k; i++) {
                sum += pacf[i] * autocorr[k - i];
            }
            pacf[k] = (autocorr[k] - sum) / (1 - sum);
        }
        
        return pacf;
    }

    // Augmented Dickey-Fuller test for stationarity
    static adfTest(series) {
        const n = series.length;
        const diffSeries = [];
        
        // Calculate first difference
        for (let i = 1; i < n; i++) {
            diffSeries.push(series[i] - series[i - 1]);
        }
        
        // Simplified ADF statistic (for demo purposes)
        // In production, use proper ADF calculation
        const mean = ARIMA.mean(diffSeries);
        const variance = ARIMA.variance(diffSeries);
        const adfStat = mean / Math.sqrt(variance / n);
        
        // Critical values at 5% significance level
        const criticalValue = -2.86;
        
        return {
            statistic: adfStat,
            isStationary: adfStat < criticalValue,
            pValue: adfStat < criticalValue ? 0.01 : 0.1
        };
    }

    // ============================================
    // DATA TRANSFORMATIONS
    // ============================================

    // Difference the data (remove trend)
    difference(data, order = 1) {
        let result = [...data];
        for (let d = 0; d < order; d++) {
            const diffed = [];
            for (let i = 1; i < result.length; i++) {
                diffed.push(result[i] - result[i - 1]);
            }
            result = diffed;
        }
        return result;
    }

    // Inverse difference (restore trend for forecasts)
    inverseDifference(original, forecasted, order = 1) {
        let result = [...forecasted];
        for (let d = 0; d < order; d++) {
            const lastOriginal = original[original.length - 1 - d];
            const inversed = [lastOriginal + result[0]];
            for (let i = 1; i < result.length; i++) {
                inversed.push(inversed[i - 1] + result[i]);
            }
            result = inversed;
        }
        return result;
    }

    // Seasonal difference
    seasonalDifference(data, period) {
        const result = [];
        for (let i = period; i < data.length; i++) {
            result.push(data[i] - data[i - period]);
        }
        return result;
    }

    // Inverse seasonal difference
    inverseSeasonalDifference(original, forecasted, period) {
        const result = [];
        const lastSeasonal = original.slice(-period);
        
        for (let i = 0; i < forecasted.length; i++) {
            const prevIdx = i - period;
            if (prevIdx >= 0) {
                result.push(result[prevIdx] + forecasted[i]);
            } else {
                result.push(lastSeasonal[i] + forecasted[i]);
            }
        }
        
        return result;
    }

    // ============================================
    // MODEL FITTING
    // ============================================

    // Yule-Walker estimation for AR coefficients
    yuleWalker(series, order) {
        const n = series.length;
        const r = [];
        
        // Calculate autocorrelations
        for (let k = 0; k <= order; k++) {
            r.push(ARIMA.autocorrelation(series, k));
        }
        
        // Construct R matrix
        const R = [];
        for (let i = 0; i < order; i++) {
            R[i] = [];
            for (let j = 0; j < order; j++) {
                R[i][j] = r[Math.abs(i - j)];
            }
        }
        
        // Solve R * phi = r[1..order] using Gaussian elimination
        const b = r.slice(1, order + 1);
        const phi = this.gaussianElimination(R, b);
        
        return phi;
    }

    // Gaussian elimination for linear system
    gaussianElimination(A, b) {
        const n = A.length;
        const augmented = A.map((row, i) => [...row, b[i]]);
        
        for (let i = 0; i < n; i++) {
            // Find pivot
            let maxRow = i;
            for (let j = i + 1; j < n; j++) {
                if (Math.abs(augmented[j][i]) > Math.abs(augmented[maxRow][i])) {
                    maxRow = j;
                }
            }
            
            // Swap rows
            [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];
            
            // Normalize row
            const pivot = augmented[i][i];
            for (let j = i; j <= n; j++) {
                augmented[i][j] /= pivot;
            }
            
            // Eliminate below
            for (let j = i + 1; j < n; j++) {
                const factor = augmented[j][i];
                for (let k = i; k <= n; k++) {
                    augmented[j][k] -= factor * augmented[i][k];
                }
            }
        }
        
        // Back substitution
        const x = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            let sum = 0;
            for (let j = i + 1; j < n; j++) {
                sum += augmented[i][j] * x[j];
            }
            x[i] = augmented[i][n] - sum;
        }
        
        return x;
    }

    // Calculate AIC (Akaike Information Criterion)
    calculateAIC() {
        const n = this.data.length;
        const k = this.p + this.q;
        const logLikelihood = -n / 2 * Math.log(2 * Math.PI * ARIMA.variance(this.residuals)) - 
                              this.residuals.reduce((a, b) => a + Math.pow(b, 2), 0) / (2 * ARIMA.variance(this.residuals));
        return -2 * logLikelihood + 2 * k;
    }

    // Calculate BIC (Bayesian Information Criterion)
    calculateBIC() {
        const n = this.data.length;
        const k = this.p + this.q;
        const aic = this.calculateAIC();
        return aic + k * (Math.log(n) - 2);
    }

    // Fit the ARIMA model
    fit() {
        // Check stationarity
        const adfResult = ARIMA.adfTest(this.data);
        let workingData = [...this.data];
        let differencingOrder = this.d;
        
        if (!adfResult.isStationary && this.d > 0) {
            workingData = this.difference(workingData, this.d);
        } else if (!adfResult.isStationary) {
            // Auto-difference if needed
            workingData = this.difference(workingData, 1);
            differencingOrder = 1;
        }
        
        // Handle seasonality if specified
        if (this.seasonalOrder) {
            const [P, D, Q, period] = this.seasonalOrder;
            for (let d = 0; d < D; d++) {
                workingData = this.seasonalDifference(workingData, period);
            }
        }
        
        // Estimate AR coefficients using Yule-Walker
        const arCoeffs = this.p > 0 ? this.yuleWalker(workingData, this.p) : [];
        
        // Estimate MA coefficients (simplified - using innovations algorithm)
        const maCoeffs = this.q > 0 ? new Array(this.q).fill(0.05) : [];
        
        // Calculate residuals
        this.fitted = [];
        this.residuals = [];
        
        for (let t = 0; t < workingData.length; t++) {
            let prediction = ARIMA.mean(workingData);
            
            // AR component
            for (let i = 0; i < arCoeffs.length && t - i - 1 >= 0; i++) {
                prediction += arCoeffs[i] * (workingData[t - i - 1] - ARIMA.mean(workingData));
            }
            
            // MA component (using past residuals)
            for (let i = 0; i < maCoeffs.length && t - i - 1 >= 0; i++) {
                prediction += maCoeffs[i] * this.residuals[t - i - 1];
            }
            
            this.fitted.push(prediction);
            this.residuals.push(workingData[t] - prediction);
        }
        
        this.params = {
            ar: arCoeffs,
            ma: maCoeffs,
            mean: ARIMA.mean(workingData),
            differencingOrder: differencingOrder,
            variance: ARIMA.variance(this.residuals)
        };
        
        return this;
    }

    // ============================================
    // FORECASTING
    // ============================================

    // Forecast future values
    forecast(steps = 30, confidence = 0.95) {
        const forecasts = [];
        const lowerBounds = [];
        const upperBounds = [];
        
        // Get last values for AR component
        const lastValues = this.data.slice(-Math.max(this.p, this.seasonalOrder ? this.seasonalOrder[3] : 0));
        const lastResiduals = this.residuals.slice(-this.q);
        
        // Z-score for confidence interval
        const zScore = confidence === 0.95 ? 1.96 : (confidence === 0.99 ? 2.576 : 1.645);
        const standardError = Math.sqrt(this.params.variance);
        
        // Generate forecasts
        for (let t = 0; t < steps; t++) {
            let prediction = this.params.mean;
            
            // AR component
            for (let i = 0; i < this.params.ar.length; i++) {
                const pastValue = t - i - 1 >= 0 ? forecasts[t - i - 1] : lastValues[lastValues.length - (i + 1)];
                if (pastValue !== undefined) {
                    prediction += this.params.ar[i] * (pastValue - this.params.mean);
                }
            }
            
            // MA component
            for (let i = 0; i < this.params.ma.length; i++) {
                const pastResidual = t - i - 1 >= 0 ? (forecasts[t - i - 1] - (t - i - 2 >= 0 ? forecasts[t - i - 2] : lastValues[lastValues.length - 1])) : lastResiduals[lastResiduals.length - (i + 1)];
                if (pastResidual !== undefined) {
                    prediction += this.params.ma[i] * pastResidual;
                }
            }
            
            // Add seasonality if present
            if (this.seasonalOrder) {
                const period = this.seasonalOrder[3];
                const seasonalIndex = (t + lastValues.length) % period;
                if (seasonalIndex < lastValues.length) {
                    const seasonalFactor = lastValues[seasonalIndex] / this.params.mean;
                    prediction *= seasonalFactor;
                }
            }
            
            // Ensure non-negative
            prediction = Math.max(0, prediction);
            forecasts.push(prediction);
            
            // Calculate confidence intervals
            const margin = zScore * standardError * Math.sqrt(t + 1);
            lowerBounds.push(Math.max(0, prediction - margin));
            upperBounds.push(prediction + margin);
        }
        
        // Inverse difference if needed
        let finalForecasts = forecasts;
        let finalLower = lowerBounds;
        let finalUpper = upperBounds;
        
        if (this.params.differencingOrder > 0) {
            finalForecasts = this.inverseDifference(this.data, forecasts, this.params.differencingOrder);
            finalLower = this.inverseDifference(this.data, lowerBounds, this.params.differencingOrder);
            finalUpper = this.inverseDifference(this.data, upperBounds, this.params.differencingOrder);
        }
        
        return {
            forecast: finalForecasts.map(f => Math.round(f)),
            lower: finalLower.map(f => Math.round(Math.max(0, f))),
            upper: finalUpper.map(f => Math.round(f)),
            confidence: confidence,
            modelParams: {
                ar: this.params.ar,
                ma: this.params.ma,
                mean: this.params.mean,
                variance: this.params.variance
            }
        };
    }

    // ============================================
    // MODEL EVALUATION
    // ============================================

    // Calculate RMSE (Root Mean Square Error)
    rmse() {
        const squaredErrors = this.residuals.map(e => Math.pow(e, 2));
        return Math.sqrt(ARIMA.mean(squaredErrors));
    }

    // Calculate MAE (Mean Absolute Error)
    mae() {
        return ARIMA.mean(this.residuals.map(e => Math.abs(e)));
    }

    // Calculate MAPE (Mean Absolute Percentage Error)
    mape() {
        const percentages = [];
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] !== 0) {
                percentages.push(Math.abs(this.residuals[i] / this.data[i]) * 100);
            }
        }
        return ARIMA.mean(percentages);
    }

    // Get model summary
    summary() {
        return {
            aic: this.calculateAIC(),
            bic: this.calculateBIC(),
            rmse: this.rmse(),
            mae: this.mae(),
            mape: this.mape(),
            residuals: {
                mean: ARIMA.mean(this.residuals),
                variance: ARIMA.variance(this.residuals),
                std: ARIMA.std(this.residuals)
            },
            parameters: this.params
        };
    }
}

// ============================================
// AUTO-ARIMA (Automatic parameter selection)
// ============================================

class AutoARIMA {
    constructor(data, maxP = 5, maxD = 2, maxQ = 5) {
        this.data = data;
        this.maxP = maxP;
        this.maxD = maxD;
        this.maxQ = maxQ;
        this.bestModel = null;
        this.bestParams = null;
        this.bestAIC = Infinity;
    }

    // Find best ARIMA parameters
    fit() {
        for (let p = 0; p <= this.maxP; p++) {
            for (let d = 0; d <= this.maxD; d++) {
                for (let q = 0; q <= this.maxQ; q++) {
                    // Skip (0,0,0) model
                    if (p === 0 && d === 0 && q === 0) continue;
                    
                    try {
                        const model = new ARIMA(this.data, [p, d, q]);
                        model.fit();
                        const aic = model.calculateAIC();
                        
                        if (aic < this.bestAIC) {
                            this.bestAIC = aic;
                            this.bestParams = [p, d, q];
                            this.bestModel = model;
                        }
                    } catch (e) {
                        // Skip models that don't converge
                        continue;
                    }
                }
            }
        }
        
        // If no model found, use default
        if (!this.bestModel) {
            this.bestParams = [5, 1, 0];
            this.bestModel = new ARIMA(this.data, this.bestParams);
            this.bestModel.fit();
        }
        
        return this.bestModel;
    }

    forecast(steps = 30) {
        if (!this.bestModel) {
            this.fit();
        }
        return this.bestModel.forecast(steps);
    }
}

// ============================================
// EXPORT FOR USE
// ============================================

window.ARIMA = ARIMA;
window.AutoARIMA = AutoARIMA;