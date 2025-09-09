
var upColor = '#00da3c';
var downColor = '#ec0000';
var data = {
	categoryData:[],
	values:[],
	volumes:[],
}
function calculateMA(dayCount, data) {
	var result = [];
	for (var i = 0, len = data.values.length; i < len; i++) {
		if (i < dayCount) {
			result.push('-');
			continue;
		}
		var sum = 0;
		for (var j = 0; j < dayCount; j++) {
			sum += data.values[i - j][1];
		}
		result.push(+(sum / dayCount).toFixed(3));
	}
	return result;
}

var kLineOption = {
    backgroundColor: 'rgba(0,0,0,0)',
	animation: false,
	legend: {
		show: false,
		bottom: 10,
		left: 'center',
		data: ['Dow-Jones index', 'MA5', 'MA10', 'MA20', 'MA30']
	},
	tooltip: {
		trigger: 'axis',
		axisPointer: {
			type: 'cross'
		},
		backgroundColor: 'rgba(245, 245, 245, 0.8)',
		borderWidth: 1,
		borderColor: '#ccc',
		padding: 10,
		textStyle: {
			color: '#000'
		},
		position: function (pos, params, el, elRect, size) {
			var obj = {top: 10};
			obj[['left', 'right'][+(pos[0] < size.viewSize[0] / 2)]] = 30;
			return obj;
		}
		// extraCssText: 'width: 170px'
	},
	axisPointer: {
		link: {xAxisIndex: 'all'},
		label: {
			backgroundColor: '#777'
		}
	},
	toolbox: {
		show: false
		// feature: {
		// 	dataZoom: {
		// 		yAxisIndex: false
		// 	},
		// 	brush: {
		// 		type: ['lineX', 'clear']
		// 	}
		// }
	},
	brush: {
		xAxisIndex: 'all',
		brushLink: 'all',
		outOfBrush: {
			colorAlpha: 0.1
		}
	},
	visualMap: {
		show: false,
		seriesIndex: 5,
		dimension: 2,
		pieces: [{
			value: 1,
			color: downColor
		}, {
			value: -1,
			color: upColor
		}]
	},
	grid: [
		{
			left: '8%',
			right: '3%',
			height: '68%',
			top: '3%'
		},
		{
			left: '8%',
			right: '3%',
			top: '74%',
			height: '16%'
		}
	],
	xAxis: [
		{
			type: 'category',
			data: data.categoryData,
			scale: true,
			boundaryGap: false,
			axisLine: {onZero: false,show: false,lineStyle: { color: '#8392A5' }},
			axisTick: {show: false},
			splitLine: {show: false},
			splitNumber: 20,
			offset: 55,
			min: 'dataMin',
			max: 'dataMax',
			axisPointer: {
				z: 100
			}
		},
		{
			type: 'category',
			gridIndex: 1,
			data: data.categoryData,
			scale: true,
			boundaryGap: false,
			axisLine: {onZero: false,show: false,lineStyle: { color: '#8392A5' }},
			axisTick: {show: false},
			splitLine: {show: false},
			axisLabel: {show: false},
			splitNumber: 20,
			min: 'dataMin',
			max: 'dataMax'
		}
	],
	yAxis: [
		{
			scale: true,
			splitArea: {
				show: false
			},
			splitLine: {show: false},
			axisTick: {show: false},
			axisLine: { show: false,lineStyle: { color: '#8392A5' } },
		},
		{
			scale: true,
			gridIndex: 1,
			splitNumber: 2,
			axisLabel: {show: false},
			axisLine: {show: false,lineStyle: { color: '#8392A5' } },
			axisTick: {show: false},
			splitLine: {show: false}
		}
	],
	dataZoom: [
		{
			type: 'inside',
			xAxisIndex: [0, 1],
			start: 70,
			end: 100
		},
		{
			show: false,
			xAxisIndex: [0, 1],
			type: 'slider',
			top: '85%',
			start: 70,
			end: 100
		}
	],
	series: [
		{
			name: 'Dow-Jones index',
			type: 'candlestick',
			data: data.values,
			itemStyle: {
				color: upColor,
				color0: downColor,
				borderColor: null,
				borderColor0: null
			},
			tooltip: {
				formatter: function (param) {
					param = param[0];
					return [
						'Date: ' + param.name + '<hr size=1 style="margin: 3px 0">',
						'Open: ' + param.data[0] + '<br/>',
						'Close: ' + param.data[1] + '<br/>',
						'Lowest: ' + param.data[2] + '<br/>',
						'Highest: ' + param.data[3] + '<br/>'
					].join('');
				}
			}
		},
		{
			name: 'MA5',
			type: 'line',
			symbol: "none",
			data: calculateMA(5, data),
			smooth: true,
			lineStyle: {
				opacity: 0.5
			}
		},
		{
			name: 'MA10',
			type: 'line',
			symbol: "none",
			data: calculateMA(10, data),
			smooth: true,
			lineStyle: {
				opacity: 0.5
			}
		},
		{
			name: 'MA20',
			type: 'line',
			symbol: "none",
			data: calculateMA(20, data),
			smooth: true,
			lineStyle: {
				opacity: 0.5
			}
		},
		{
			name: 'MA30',
			type: 'line',
			symbol: "none",
			data: calculateMA(30, data),
			smooth: true,
			lineStyle: {
				opacity: 0.5
			}
		},
		{
			name: 'Volume',
			type: 'bar',
			xAxisIndex: 1,
			yAxisIndex: 1,
			data: data.volumes
		}
	]
}

module.exports = {
  data: kLineOption
}