import re
import math

with open('js/graph.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

# Extract LOCATIONS dictionary
loc_match = re.search(r'const LOCATIONS = \{(.*?)\};', js_content, re.DOTALL)
if loc_match:
    loc_text = loc_match.group(1)
    locs = {}
    for line in loc_text.split('\n'):
        if ':' in line and 'lat:' in line:
            parts = line.split(':')
            name = parts[0].strip().replace('"', '')
            lat = float(re.search(r'lat:\s*([0-9.]+)', line).group(1))
            lng = float(re.search(r'lng:\s*([0-9.]+)', line).group(1))
            locs[name] = {'lat': lat, 'lng': lng}

    def hav(lat1, lon1, lat2, lon2):
        R = 6371; dlat = math.radians(lat2 - lat1); dlon = math.radians(lon2 - lon1)
        a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
        return 2 * R * math.atan2(math.sqrt(a), math.sqrt(1-a)) * 1.35

    graph = {k: [] for k in locs}
    for k, v in locs.items():
        for k2, v2 in locs.items():
            if k != k2:
                d = hav(v['lat'], v['lng'], v2['lat'], v2['lng'])
                if d <= 4.0: # Any node within 4 KM is a direct edge! Total connectivity.
                    graph[k].append(f'["{k2}", {round(d, 2)}]')

    # Airport is isolated. Connect to nearest 4 explicitly.
    airport_dists = [(k, hav(locs['Gwalior Airport']['lat'], locs['Gwalior Airport']['lng'], v['lat'], v['lng'])) for k, v in locs.items() if k != 'Gwalior Airport']
    airport_dists.sort(key=lambda x: x[1])
    for k, d in airport_dists[:4]:
        if f'["{k}", {round(d, 2)}]' not in graph['Gwalior Airport']:
            graph['Gwalior Airport'].append(f'["{k}", {round(d, 2)}]')
        if f'["Gwalior Airport", {round(d, 2)}]' not in graph[k]:
            graph[k].append(f'["Gwalior Airport", {round(d, 2)}]')

    # Generate string
    graph_js = 'const GRAPH = {\n'
    for k, v in graph.items():
        graph_js += f'  "{k}": [\n    ' + ', '.join(v) + '\n  ],\n'
    graph_js += '};'

    # Replace in file
    js_content = re.sub(r'const GRAPH = \{.*?\};', graph_js, js_content, flags=re.DOTALL)
    
    with open('js/graph.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print("Graph fully woven and updated!")
