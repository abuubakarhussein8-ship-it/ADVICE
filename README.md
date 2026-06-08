# Lab 5 API Assignment

Student: Abuubakar Hussein Ali  
Registration Number: 24BITO25

## Maelezo ya Kazi

Hii repository ina majibu ya Lab 5 ya Web Technologies. Kazi kuu iliyokamilishwa hapa ni
Question 4, ambayo inatumia Advice Slip API kupata random advice na kuionyesha kwenye
browser bila kureload page.

## Completed Tasks

- Question 4: Random advice page using the Advice Slip API.
- Button ya kupata advice mpya.
- Kuonyesha advice kutoka kwenye path `data.slip.advice`.
- Kuonyesha slip ID kutoka kwenye `data.slip.id`.
- Kutumia `?t=${Date.now()}` kwenye URL ili kusaidia kupata advice mpya kila click.
- Kuonyesha ujumbe wa error ikiwa request itashindwa.

## Files

- `index.html` - homepage ya project.
- `styles.css` - styling ya pages.
- `q4.html` - ukurasa wa Question 4.
- `q4.js` - JavaScript ya kufetch na kuonyesha advice.

## Jinsi ya Ku-run

Fungua terminal ndani ya folder ya project, kisha run:

```bash
python -m http.server
```

Baada ya hapo fungua browser na tembelea:

```text
http://localhost:8000/
```

Kisha fungua Question 4 na bonyeza button kupata random advice.
