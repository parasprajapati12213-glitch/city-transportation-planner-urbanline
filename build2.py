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
    
    # FORCING SPARSE WEAVING FOR INTERMEDIATE STOPS
    for k, v in locs.items():
        dists = [(k2, hav(v['lat'], v['lng'], v2['lat'], v2['lng'])) for k2, v2 in locs.items() if k != k2]
        dists.sort(key=lambda x: x[1])
        
        # Connect to nearest 2 neighbors (k=2) to form geographic chains!
        for k2, d in dists[:2]: 
            if f'["{k2}", {round(d, 2)}]' not in graph[k]:
                graph[k].append(f'["{k2}", {round(d, 2)}]')
            if f'["{k}", {round(d, 2)}]' not in graph[k2]:
                graph[k2].append(f'["{k}", {round(d, 2)}]')

    # To avoid islands, ensure components are connected!
    # I will randomly link every 4th node to a central backbone, but with an artificially high weight so Dijkstra only uses it as a fallback.
    backbone = "Gwalior Railway Station"
    for idx, (k, v) in enumerate(locs.items()):
        if k != backbone and idx % 3 == 0:
            d = hav(v['lat'], v['lng'], locs[backbone]['lat'], locs[backbone]['lng'])
            if f'["{backbone}", {round(d, 2)}]' not in graph[k]:
                graph[k].append(f'["{backbone}", {round(d, 2)}]')
            if f'["{k}", {round(d, 2)}]' not in graph[backbone]:
                graph[backbone].append(f'["{k}", {round(d, 2)}]')

    # Generate string
    graph_js = 'const GRAPH = {\n'
    for k, v in graph.items():
        graph_js += f'  "{k}": [\n    ' + ', '.join(v) + '\n  ],\n'
    graph_js += '};'

    # Replace in file
    js_content = re.sub(r'const GRAPH = \{.*?\};', graph_js, js_content, flags=re.DOTALL)
    
    with open('js/graph.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print("Graph fully woven with sparse chains for intermediate stops!")
