const axios = require('axios');

const partner = axios.create({
  baseURL: 'https://api.partner-bank.example.com/v2',
  headers: {
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJwYXltZW50cy1zdmMiLCJhdWQiOiJwYXJ0bmVyLWFwaSIsImlhdCI6MTczMzkwMDAwMH0.yeCHq79UbfyLqf5_aY6J7QiSaFga_V9ZPlLJvcLvfTA',
  },
});

module.exports = partner;
