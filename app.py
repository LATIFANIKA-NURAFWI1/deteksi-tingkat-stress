# =========================================================
#   FuzzyStress — app.py
#   Backend Flask: Logika Fuzzy Tsukamoto (Fuzzifikasi,
#   81 Rules, Inferensi, Defuzzifikasi)
#   Endpoint: POST /api/inferensi
# =========================================================

from flask import Flask, request, jsonify, send_from_directory
import os
import math

app = Flask(__name__, static_folder='.', static_url_path='')

# =========================================================
#   1. FUZZIFIKASI
#   (Terjemahan 1:1 dari fungsi JS: fuzzifyAP, fuzzifySS,
#    fuzzifySD, fuzzifySH)
# =========================================================

def fuzzifyAP(x):
    mu = {'rendah': 0.0, 'sedang': 0.0, 'tinggi': 0.0}

    if x <= 1:
        mu['rendah'] = 1.0
    elif x > 1 and x < 2.5:
        mu['rendah'] = (2.5 - x) / (2.5 - 1)

    if x >= 1.5 and x <= 3:
        mu['sedang'] = (x - 1.5) / (3 - 1.5)
    elif x > 3 and x <= 4.5:
        mu['sedang'] = (4.5 - x) / (4.5 - 3)

    if x >= 3.5 and x <= 5:
        mu['tinggi'] = (x - 3.5) / (5 - 3.5)
    elif x > 5:
        mu['tinggi'] = 1.0

    return mu


def fuzzifySS(x):
    mu = {'rendah': 0.0, 'sedang': 0.0, 'tinggi': 0.0}

    if x <= 1:
        mu['rendah'] = 1.0
    elif x > 1 and x < 2.5:
        mu['rendah'] = (2.5 - x) / (2.5 - 1)

    if x >= 1.5 and x <= 3:
        mu['sedang'] = (x - 1.5) / (3 - 1.5)
    elif x > 3 and x <= 4.5:
        mu['sedang'] = (4.5 - x) / (4.5 - 3)

    if x >= 3.5 and x <= 5:
        mu['tinggi'] = (x - 3.5) / (5 - 3.5)
    elif x > 5:
        mu['tinggi'] = 1.0

    return mu


def fuzzifySD(x):
    mu = {'kurang': 0.0, 'cukup': 0.0, 'lebih': 0.0}

    if x <= 4:
        mu['kurang'] = 1.0
    elif x > 4 and x < 6:
        mu['kurang'] = (6 - x) / (6 - 4)

    if x >= 4 and x <= 7:
        mu['cukup'] = (x - 4) / (7 - 4)
    elif x > 7 and x <= 9:
        mu['cukup'] = (9 - x) / (9 - 7)

    if x >= 8 and x <= 9:
        mu['lebih'] = (x - 8) / (9 - 8)
    elif x > 9:
        mu['lebih'] = 1.0

    return mu


def fuzzifySH(x):
    mu = {'sedikit': 0.0, 'sedang': 0.0, 'banyak': 0.0}

    if x <= 2:
        mu['sedikit'] = 1.0
    elif x > 2 and x < 5:
        mu['sedikit'] = (5 - x) / (5 - 2)

    if x >= 3 and x <= 6:
        mu['sedang'] = (x - 3) / (6 - 3)
    elif x > 6 and x <= 9:
        mu['sedang'] = (9 - x) / (9 - 6)

    if x >= 8 and x <= 10:
        mu['banyak'] = (x - 8) / (10 - 8)
    elif x > 10:
        mu['banyak'] = 1.0

    return mu


# =========================================================
#   2. INVERS Z (Tsukamoto output MF)
#   (Terjemahan 1:1 dari fungsi JS: calculateZ)
# =========================================================

def calculateZ(alpha, category):
    if category == 'rendah':
        return 35 * alpha
    if category == 'sedang':
        return (40 * alpha) + 25
    if category == 'tinggi':
        return (40 * alpha) + 60
    return 0.0


# =========================================================
#   3. GENERATE 81 RULES
#   (Terjemahan 1:1 dari fungsi JS: generateRules)
# =========================================================

def generateRules():
    apKeys = ['rendah', 'sedang', 'tinggi']
    ssKeys = ['rendah', 'sedang', 'tinggi']
    sdKeys = ['kurang', 'cukup', 'lebih']
    shKeys = ['sedikit', 'sedang', 'banyak']
    rules = []
    rule_id = 1

    for ap in apKeys:
        for ss in ssKeys:
            for sd in sdKeys:
                for sh in shKeys:
                    apVal = 0 if ap == 'rendah' else (1 if ap == 'sedang' else 2)
                    ssVal = 2 if ss == 'rendah' else (1 if ss == 'sedang' else 0)
                    sdVal = 2 if sd == 'kurang' else (1 if sd == 'cukup' else 0)
                    shVal = 0 if sh == 'sedikit' else (1 if sh == 'sedang' else 2)
                    sumScore = apVal + ssVal + sdVal + shVal

                    output = 'sedang'
                    if sumScore <= 3:
                        output = 'rendah'
                    elif sumScore >= 6:
                        output = 'tinggi'

                    rules.append({
                        'id': rule_id,
                        'ap': ap,
                        'ss': ss,
                        'sd': sd,
                        'sh': sh,
                        'output': output
                    })
                    rule_id += 1

    return rules


# Diinisialisasi sekali saat server start (sama seperti const STRESS_RULES = generateRules())
STRESS_RULES = generateRules()


# =========================================================
#   4. INFERENSI TSUKAMOTO
#   (Terjemahan 1:1 dari fungsi JS: inferensiTsukamoto)
# =========================================================

def inferensiTsukamoto(ap, ss, sd, sh):
    muAP = fuzzifyAP(ap)
    muSS = fuzzifySS(ss)
    muSD = fuzzifySD(sd)
    muSH = fuzzifySH(sh)

    activeRules = []
    weightedSum = 0.0
    divisor = 0.0

    for rule in STRESS_RULES:
        valAP = muAP[rule['ap']]
        valSS = muSS[rule['ss']]
        valSD = muSD[rule['sd']]
        valSH = muSH[rule['sh']]
        alpha = min(valAP, valSS, valSD, valSH)

        if alpha > 0:
            z = calculateZ(alpha, rule['output'])
            activeRules.append({
                'rule': rule,
                'alpha': alpha,
                'z': z
            })
            weightedSum += alpha * z
            divisor += alpha

    skorStress = 0.0
    if divisor > 0:
        skorStress = weightedSum / divisor

    status = "Tidak Depresi (Stres Rendah/Terkontrol)"
    if skorStress > 60:
        status = "Indikasi Depresi (Stres Sangat Tinggi)"
    elif skorStress > 35:
        status = "Stres Sedang"

    # Kembalian JSON: struktur & nama properti SAMA PERSIS dengan objek JS
    return {
        'skorStress': round(skorStress, 2),
        'status': status,
        'muAP': muAP,
        'muSS': muSS,
        'muSD': muSD,
        'muSH': muSH,
        'activeRules': activeRules,
        'divisor': divisor,
        'weightedSum': weightedSum
    }


# =========================================================
#   5. FLASK ROUTES
# =========================================================

@app.route('/')
def index():
    """Serve the main HTML page."""
    return send_from_directory('.', 'index.html')


@app.route('/api/inferensi', methods=['POST'])
def api_inferensi():
    """
    Endpoint inferensi Fuzzy Tsukamoto.
    Menerima JSON payload: { ap, ss, sd, sh }
    Mengembalikan JSON hasil inferensi.
    """
    data = request.get_json(force=True)

    try:
        ap = float(data['ap'])
        ss = float(data['ss'])
        sd = float(data['sd'])
        sh = float(data['sh'])
    except (KeyError, TypeError, ValueError) as e:
        return jsonify({'error': f'Parameter tidak valid: {str(e)}'}), 400

    result = inferensiTsukamoto(ap, ss, sd, sh)
    return jsonify(result)


# =========================================================
#   6. ENTRY POINT
# =========================================================

if __name__ == '__main__':
    app.run(debug=True, port=8080)
