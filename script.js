// Event listener para o formulário
document.getElementById('qualityForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obter valores do formulário
    const deviceId = document.getElementById('deviceId').value;
    const temperature = parseFloat(document.getElementById('temperature').value);
    const pressure = parseFloat(document.getElementById('pressure').value);
    const flowRate = parseFloat(document.getElementById('flowRate').value);
    const efficiency = parseFloat(document.getElementById('efficiency').value);
    const observations = document.getElementById('observations').value;
    
    // Validações
    if (!validateInput(temperature, pressure, flowRate, efficiency)) {
        alert('Por favor, verifique os valores inseridos!');
        return;
    }
    
    // Processar dados
    const analysis = processQualityAnalysis(temperature, pressure, flowRate, efficiency);
    
    // Exibir resultados
    displayResults(deviceId, analysis, temperature, pressure, flowRate, efficiency);
});

/**
 * Validar entrada de dados
 */
function validateInput(temp, pressure, flowRate, efficiency) {
    // Validação básica de valores
    if (temp < -50 || temp > 150) {
        alert('Temperatura fora do intervalo (-50°C a 150°C)');
        return false;
    }
    
    if (pressure < 0 || pressure > 100) {
        alert('Pressão fora do intervalo (0 a 100 Bar)');
        return false;
    }
    
    if (flowRate < 0 || flowRate > 1000) {
        alert('Vazão fora do intervalo (0 a 1000 L/min)');
        return false;
    }
    
    if (efficiency < 0 || efficiency > 100) {
        alert('Eficiência fora do intervalo (0 a 100%)');
        return false;
    }
    
    return true;
}

/**
 * Processar análise de qualidade
 */
function processQualityAnalysis(temperature, pressure, flowRate, efficiency) {
    // Cálculo do índice de conformidade
    const complianceIndex = calculateCompliance(temperature, pressure, flowRate, efficiency);
    
    // Determinar status
    const status = getStatus(complianceIndex);
    
    // Gerar recomendações
    const recommendations = generateRecommendations(temperature, pressure, flowRate, efficiency, status);
    
    return {
        complianceIndex: complianceIndex,
        status: status,
        recommendations: recommendations
    };
}

/**
 * Calcular índice de conformidade
 */
function calculateCompliance(temperature, pressure, flowRate, efficiency) {
    // Fórmula simplificada de conformidade
    // Baseada em ponderação de parâmetros
    
    // Normalizar valores para 0-100
    const tempScore = Math.max(0, 100 - Math.abs(temperature - 25) * 2); // Ideal em 25°C
    const pressureScore = Math.max(0, 100 - Math.abs(pressure - 6) * 5); // Ideal em 6 Bar
    const flowRateScore = Math.max(0, Math.min(100, flowRate * 0.1)); // Aumenta com vazão
    const efficiencyScore = efficiency; // Já está em %
    
    // Média ponderada
    const compliance = (tempScore * 0.25 + pressureScore * 0.25 + flowRateScore * 0.25 + efficiencyScore * 0.25);
    
    return Math.round(compliance * 10) / 10;
}

/**
 * Determinar status baseado na conformidade
 */
function getStatus(complianceIndex) {
    if (complianceIndex >= 85) {
        return { label: '✓ Excelente', color: '#27ae60', class: 'status-excellent' };
    } else if (complianceIndex >= 70) {
        return { label: '◐ Bom', color: '#3498db', class: 'status-good' };
    } else if (complianceIndex >= 50) {
        return { label: '⚠ Aceitável', color: '#f39c12', class: 'status-acceptable' };
    } else {
        return { label: '✗ Crítico', color: '#e74c3c', class: 'status-critical' };
    }
}

/**
 * Gerar recomendações
 */
function generateRecommendations(temperature, pressure, flowRate, efficiency, status) {
    let recommendations = [];
    
    if (temperature > 40) {
        recommendations.push('Reduzir temperatura do sistema');
    }
    
    if (temperature < 5) {
        recommendations.push('Aumentar temperatura - risco de congelamento');
    }
    
    if (pressure > 8) {
        recommendations.push('Reduzir pressão - sobrecarga do sistema');
    }
    
    if (pressure < 2) {
        recommendations.push('Aumentar pressão - insuficiência do sistema');
    }
    
    if (flowRate < 5) {
        recommendations.push('Aumentar vazão - fluxo insuficiente');
    }
    
    if (efficiency < 70) {
        recommendations.push('Revisar eficiência - possível manutenção necessária');
    }
    
    if (recommendations.length === 0) {
        recommendations.push('Sistema operando dentro dos parâmetros normais');
    }
    
    return recommendations;
}

/**
 * Exibir resultados na página
 */
function displayResults(deviceId, analysis, temperature, pressure, flowRate, efficiency) {
    // Preencher cards de resultados
    document.getElementById('resultDeviceId').textContent = deviceId;
    document.getElementById('resultStatus').textContent = analysis.status.label;
    document.getElementById('resultCompliance').textContent = analysis.complianceIndex + '%';
    document.getElementById('resultRecommendations').textContent = 
        analysis.recommendations.length > 0 ? analysis.recommendations[0] : 'Nenhuma ação necessária';
    
    // Preencher tabela de detalhes
    document.getElementById('detailTemperature').textContent = temperature + '°C';
    document.getElementById('detailPressure').textContent = pressure + ' Bar';
    document.getElementById('detailFlowRate').textContent = flowRate + ' L/min';
    document.getElementById('detailEfficiency').textContent = efficiency + '%';
    
    // Aplicar cor ao status
    const statusElement = document.getElementById('resultStatus');
    statusElement.style.color = analysis.status.color;
    
    // Mostrar seção de resultados
    document.getElementById('resultsSection').style.display = 'block';
    
    // Scroll para resultados
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    
    // Log para debugger
    console.log('Análise Processada:', {
        deviceId: deviceId,
        analysis: analysis,
        parameters: {
            temperature: temperature,
            pressure: pressure,
            flowRate: flowRate,
            efficiency: efficiency
        }
    });
}

// Função auxiliar para formatação de números
function formatNumber(num, decimals = 2) {
    return num.toFixed(decimals);
}

// Event listener para validação em tempo real
document.getElementById('efficiency').addEventListener('input', function() {
    if (this.value > 100) {
        this.value = 100;
    }
    if (this.value < 0) {
        this.value = 0;
    }
});