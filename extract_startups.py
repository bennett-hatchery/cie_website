import openpyxl
import json
import os
import re

wb = openpyxl.load_workbook(r'c:\Projects\CIE\bennett-university-hatchery\public\startup portfolio\Current Startups\Startup Details 04.07.26.xlsx', data_only=True)

LOGO_MAP = {
    'savart': '/startup portfolio/Graduated Startups/Savart.jpg',
    'instadapp': '/startup portfolio/Graduated Startups/insta-Dapp.jpg',
    'childrenwhocode': '/startup portfolio/Current Startups/CWC.webp',
    'cwc': '/startup portfolio/Current Startups/CWC.webp',
    'physics mindboggler': '/startup portfolio/Graduated Startups/Physics MindBoggler.png',
    'horses mouth': '/startup portfolio/Graduated Startups/Horsesmouth.jpg',
    'horse': '/startup portfolio/Graduated Startups/Horsesmouth.jpg',
    'qadira': '/startup portfolio/Graduated Startups/qadira-image__hash-5d885c.png',
    'vaayu sense': '/startup portfolio/Graduated Startups/Vaayusense.jfif',
    'sarvh': '/startup portfolio/Graduated Startups/Sarvh.png',
    'dogowala': '/startup portfolio/Graduated Startups/Dogowala.jpeg',
    'thelaybel': '/startup portfolio/Graduated Startups/Dogowala.jpeg',
    'ekomart': '/startup portfolio/Graduated Startups/Ekomart.jpg',
    'akshay': '/startup portfolio/Graduated Startups/Akshay.jpg',
    'terrasols': '/startup portfolio/Current Startups/TERRASOLS-SOLUTIONS-PRIVATE-LIMITED.jpg',
    'infyn': '/startup portfolio/Current Startups/My Job AI.jpeg',
    'myjobb': '/startup portfolio/Current Startups/My Job AI.jpeg',
    'halfbillion': '/startup portfolio/Current Startups/HALFBILLION.jpg',
    'zenher': '/startup portfolio/Current Startups/ZENHER TECHNOLOGIES PRIVATE LIMITED.png',
    'old hawk': '/startup portfolio/Current Startups/Old Halk.jpg',
    'arpree': '/startup portfolio/Current Startups/ARPREE TECH SOLUTIONS.webp',
    'sahita': '/startup portfolio/Current Startups/SAHITA CABSWALE INNOVATIONS.png',
    'cabswale': '/startup portfolio/Current Startups/SAHITA CABSWALE INNOVATIONS.png',
    'mimasa': '/startup portfolio/Current Startups/mimasa-logo.png',
    'gbv ark': '/startup portfolio/Current Startups/GBV ARK 1 PRIVATE LIMITED.jpg',
    'quasi': '/startup portfolio/Current Startups/quasi_intelligence_logo.jpg',
    'visecure': '/startup portfolio/Current Startups/VISECURE SYSTEMS PRIVATE LIMITED.png',
    'visual cognition': '/startup portfolio/Current Startups/Visual Cognition.jpg',
    'vrdionx': '/startup portfolio/Current Startups/Vrdionx.jpeg',
    'ezlearn': '/startup portfolio/Current Startups/Ezlearn.png',
    'adrith': '/startup portfolio/Current Startups/ADRITH TRAWELL logo3.png',
    'syinq': '/startup portfolio/Current Startups/Syinq.png',
    'syntra': '/startup portfolio/Current Startups/Syntra Tech.jpg',
}

def clean_text(s):
    if not s:
        return ''
    s = str(s).replace('\n', ' ').strip()
    s = re.sub(r'[\x00-\x1f\x7f-\x9f]', '', s)
    s = re.sub(r'\s+', ' ', s)
    return s

def resolve_logo(name):
    low = name.lower()
    for k, v in LOGO_MAP.items():
        if k in low:
            return v
    clean = re.sub(r'[^a-zA-Z0-9]', '', name)[:16]
    return f"https://avatar.vercel.sh/{clean}.png"

final_startups = []
seen = set()

# Process External Startups (Flagship Funded Cohort)
ws_ext = wb['External Startup ']
for i, r in enumerate(ws_ext.iter_rows(values_only=True)):
    if i >= 3 and any(r) and r[2]:
        name = str(r[2]).strip()
        clean_name = name.split('\n')[0].strip()
        if clean_name.lower() in seen:
            continue
        seen.add(clean_name.lower())
        
        sector = clean_text(r[1]) or 'AI & Technology'
        desc = clean_text(r[3]) or f'Pioneering startup in {sector} accelerated by Bennett Hatchery Foundation.'
        founder = clean_text(r[4]) or 'Bennett Incubatee'
        fund = clean_text(r[6]) or 'Startup India Seed Fund'
        email = clean_text(r[12]) if len(r) > 12 and r[12] else None
        
        final_startups.append({
            'name': clean_name,
            'sector': sector.replace('Technology-AI', 'AI & DeepTech').replace('Fin-Tech', 'FinTech'),
            'founders': founder,
            'description': desc,
            'stage': 'Incubated',
            'funding_stage': fund,
            'logo': resolve_logo(clean_name),
            'email': email if email and '@' in email else None,
            'website': None,
            'linkedin': None,
            'twitter': None
        })

# Process Launched & Alumni Startups
ws_launch = wb['Launched Startups']
for i, r in enumerate(ws_launch.iter_rows(values_only=True)):
    if i >= 3 and any(r) and r[2]:
        name = str(r[2]).strip()
        clean_title = name.split('\n')[0].strip()
        if clean_title.lower() in seen:
            continue
        seen.add(clean_title.lower())
        
        sector = clean_text(r[1]) or 'Technology'
        desc = clean_text(r[3]) or f'Innovative enterprise in {sector} accelerated at Bennett Hatchery.'
        founder = clean_text(r[4]) or 'Bennett Alumni Founder'
        fund = clean_text(r[7]) if len(r) > 7 and r[7] else 'Bootstrapped'
        status = clean_text(r[8]) if len(r) > 8 and r[8] else 'Active'
        link = clean_text(r[15]) if len(r) > 15 and r[15] else None
        email = clean_text(r[13]) if len(r) > 13 and r[13] else None
        
        final_startups.append({
            'name': clean_title,
            'sector': sector.replace('Ed Tech.', 'EdTech').replace('Edu-Tech', 'EdTech').replace('Bio-Tech', 'BioTech'),
            'founders': founder,
            'description': desc if desc else f'{clean_title} is an innovative enterprise in {sector}.',
            'stage': status if status in ['Active', 'Dormant', 'MVP', 'Early Stage', 'Graduated'] else 'Graduated',
            'funding_stage': fund if fund and fund != 'NA' else 'Bootstrapped',
            'logo': resolve_logo(clean_title),
            'email': email if email and '@' in email else None,
            'website': link if link and ('http' in link or '.com' in link or '.in' in link) else None,
            'linkedin': None,
            'twitter': None
        })

print(f"Total extracted startups: {len(final_startups)}")
with open('startups_extracted.json', 'w', encoding='utf-8') as f:
    json.dump(final_startups, f, indent=2, ensure_ascii=False)
print("Successfully regenerated startups_extracted.json")
