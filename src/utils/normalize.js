export const normalizeCurrent = (apiData) => {
    const tempC = apiData.main?.temp || 0;
    const condition = apiData.weather?.[0]?.main || 'Unknown';
    const icon = apiData.weather?.[0]?.icon || '01d';
    const cloudinessPct = apiData.clouds?.all || 0;
    const windSpeed = apiData.wind?.speed || 0;
    const windDeg = apiData.wind?.deg || 0;

    const rain = apiData.rain?.['3h'] || 0;
    const snow = apiData.snow?.['3h'] || 0;
    const popPct = Math.round((apiData.pop || 0) * 100);

    let precipitationType = 'none';
    let amountMm = 0;

    if (snow > 0) {
        precipitationType = 'snow';
        amountMm = snow;
    } else if (rain > 0) {
        precipitationType = 'rain';
        amountMm = rain;
    }

    return {
        tempC: Math.round(tempC),
        condition,
        icon,
        cloudinessPct,
        windSpeed: Math.round(windSpeed * 10) / 10,
        windDeg,
        precipitation: {
            popPct,
            type: precipitationType,
            amountMm: Math.round(amountMm * 10) / 10,
        },
        fetchedAt: Date.now(),
    };
};

export const aggregateForecast = (apiData) => {
    const list = apiData.list || [];
    const dailyMap = new Map();

    list.forEach((item) => {
        const date = new Date(item.dt * 1000);
        const dateISO = date.toISOString().split('T')[0];
        const hour = date.getHours();

        if (!dailyMap.has(dateISO)) {
            dailyMap.set(dateISO, {
                dateISO,
                temps: [],
                conditions: [],
                icons: [],
                pops: [],
                rains: [],
                snows: [],
                windSpeeds: [],
                cloudiness: [],
                noonSlot: null,
            });
        }

        const day = dailyMap.get(dateISO);
        day.temps.push(item.main?.temp || 0);
        day.conditions.push(item.weather?.[0]?.main || 'Unknown');
        day.icons.push(item.weather?.[0]?.icon || '01d');
        day.pops.push(item.pop || 0);
        day.rains.push(item.rain?.['3h'] || 0);
        day.snows.push(item.snow?.['3h'] || 0);
        day.windSpeeds.push(item.wind?.speed || 0);
        day.cloudiness.push(item.clouds?.all || 0);

        if (hour >= 11 && hour <= 13 && !day.noonSlot) {
            day.noonSlot = {
                condition: item.weather?.[0]?.main || 'Unknown',
                icon: item.weather?.[0]?.icon || '01d',
            };
        }
    });

    const fetchedAt = Date.now();
    const result = Array.from(dailyMap.values())
        .slice(0, 5)
        .map((day, index) => {
            const tempMinC = Math.round(Math.min(...day.temps));
            const tempMaxC = Math.round(Math.max(...day.temps));
            const popPct = Math.round(Math.max(...day.pops) * 100);
            const rainSum = day.rains.reduce((a, b) => a + b, 0);
            const snowSum = day.snows.reduce((a, b) => a + b, 0);
            const windSpeedAvg =
                Math.round((day.windSpeeds.reduce((a, b) => a + b, 0) / day.windSpeeds.length) * 10) / 10;
            const cloudinessAvgPct = Math.round(
                day.cloudiness.reduce((a, b) => a + b, 0) / day.cloudiness.length,
            );

            let precipitationType = 'none';
            let amountMm = 0;

            if (snowSum > 0) {
                precipitationType = 'snow';
                amountMm = snowSum;
            } else if (rainSum > 0) {
                precipitationType = 'rain';
                amountMm = rainSum;
            }

            const noonSlot = day.noonSlot || {
                condition: day.conditions[Math.floor(day.conditions.length / 2)],
                icon: day.icons[Math.floor(day.icons.length / 2)],
            };

            return {
                dateISO: day.dateISO,
                tempMinC,
                tempMaxC,
                condition: noonSlot.condition,
                icon: noonSlot.icon,
                precipitation: {
                    popPct,
                    type: precipitationType,
                    amountMm: Math.round(amountMm * 10) / 10,
                },
                windSpeedAvg,
                cloudinessAvgPct,
                fetchedAt: index === 0 ? fetchedAt : undefined,
            };
        });

    return result;
};
