#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <queue>
#include <algorithm>
#include <cmath>
#include <limits>
#include <sstream>
#include <ctime>
#include <cstdlib>

using namespace std;

struct Point { double lat, lng; };

struct Edge {
    string to;
    double weight;
};

// Global exact OSM-style coordinates
unordered_map<string, Point> coords = {
    {"Gwalior Fort", {26.2351, 78.1706}},
    {"Gwalior Railway Station", {26.2189, 78.1728}},
    {"Padav Bus Stop", {26.2124, 78.1772}},
    {"Phool Bagh", {26.2175, 78.1841}},
    {"City Centre", {26.2086, 78.1886}},
    {"Lashkar", {26.2005, 78.1692}},
    {"Maharaj Bada", {26.2132, 78.1839}},
    {"Morar", {26.2273, 78.2208}},
    {"Thatipur", {26.2237, 78.2012}},
    {"Gole Ka Mandir", {26.2319, 78.2118}},
    {"University Road", {26.2260, 78.1950}},
    {"ITM University", {26.2356, 78.1990}},
    {"Roop Singh Stadium", {26.2041, 78.1906}},
    {"Hazira", {26.2285, 78.1769}},
    {"Gwalior Bus Stand", {26.2150, 78.1861}},
    {"Tansen Tomb", {26.2202, 78.1739}},
    {"Gandhi Road", {26.2095, 78.1801}},
    {"Kampu", {26.2020, 78.2010}},
    {"Murar Cantt", {26.2340, 78.2175}},
    {"Janak Ganj", {26.2066, 78.1925}},
    {"Jai Vilas Palace", {26.2131, 78.1868}},
    {"Dabra Road", {26.2000, 78.2100}},
    {"Basoda Stand", {26.2210, 78.1815}},
    {"Gwaltoli", {26.2170, 78.1764}},
    {"Cancer Hospital", {26.1950, 78.1980}},
    {"ABV-IIITM", {26.2500, 78.1740}},
    {"Scindia School", {26.2320, 78.1660}},
    {"High Court", {26.2100, 78.1820}},
    {"DD Mall", {26.2150, 78.1800}},
    {"Gwalior Airport", {26.2934, 78.2278}}
};

unordered_map<string, vector<Edge>> graphOptions = {
    {"Gwalior Fort", {{"Hazira", 1.2}, {"Gwalior Railway Station", 1.8}, {"Tansen Tomb", 1.5}, {"Gwaltoli", 1.0}, {"Scindia School", 0.5}}},
    {"Scindia School", {{"Gwalior Fort", 0.5}, {"Lashkar", 3.0}}},
    {"Gwalior Railway Station", {{"Gwalior Fort", 1.8}, {"Padav Bus Stop", 0.8}, {"Gwaltoli", 0.7}, {"Gwalior Bus Stand", 1.2}, {"Gandhi Road", 1.0}, {"Tansen Tomb", 1.0}, {"High Court", 1.1}}},
    {"High Court", {{"Gwalior Railway Station", 1.1}, {"City Centre", 0.8}, {"Gandhi Road", 0.6}}},
    {"Padav Bus Stop", {{"Gwalior Railway Station", 0.8}, {"Maharaj Bada", 1.1}, {"Gandhi Road", 0.9}, {"Lashkar", 1.5}, {"Phool Bagh", 1.4}, {"DD Mall", 0.8}}},
    {"DD Mall", {{"Padav Bus Stop", 0.8}, {"Phool Bagh", 0.6}, {"Maharaj Bada", 0.7}}},
    {"Phool Bagh", {{"Padav Bus Stop", 1.4}, {"Maharaj Bada", 0.6}, {"Jai Vilas Palace", 0.5}, {"Gwalior Bus Stand", 0.8}, {"City Centre", 1.0}, {"DD Mall", 0.6}}},
    {"City Centre", {{"Phool Bagh", 1.0}, {"Roop Singh Stadium", 0.7}, {"Janak Ganj", 0.5}, {"Kampu", 1.8}, {"Gandhi Road", 1.2}, {"High Court", 0.8}}},
    {"Lashkar", {{"Padav Bus Stop", 1.5}, {"Gandhi Road", 1.0}, {"Janak Ganj", 1.8}, {"Dabra Road", 2.5}, {"Scindia School", 3.0}}},
    {"Maharaj Bada", {{"Padav Bus Stop", 1.1}, {"Phool Bagh", 0.6}, {"Jai Vilas Palace", 0.4}, {"Basoda Stand", 0.5}, {"Gwalior Bus Stand", 0.7}, {"DD Mall", 0.7}}},
    {"Morar", {{"Murar Cantt", 0.8}, {"Gole Ka Mandir", 1.5}, {"Thatipur", 2.0}}},
    {"Thatipur", {{"Morar", 2.0}, {"Gole Ka Mandir", 1.2}, {"University Road", 1.0}, {"Kampu", 1.5}}},
    {"Gole Ka Mandir", {{"Thatipur", 1.2}, {"Morar", 1.5}, {"Murar Cantt", 1.0}, {"University Road", 1.8}, {"ITM University", 2.0}, {"ABV-IIITM", 2.5}, {"Gwalior Airport", 7.5}}},
    {"Gwalior Airport", {{"Gole Ka Mandir", 7.5}, {"Murar Cantt", 8.0}}},
    {"University Road", {{"Thatipur", 1.0}, {"Gole Ka Mandir", 1.8}, {"ITM University", 1.0}, {"Hazira", 2.2}, {"Basoda Stand", 1.5}}},
    {"ITM University", {{"University Road", 1.0}, {"Gole Ka Mandir", 2.0}, {"Hazira", 2.5}}},
    {"ABV-IIITM", {{"Gole Ka Mandir", 2.5}, {"Hazira", 2.0}}},
    {"Roop Singh Stadium", {{"City Centre", 0.7}, {"Janak Ganj", 0.6}, {"Kampu", 1.2}}},
    {"Hazira", {{"Gwalior Fort", 1.2}, {"Tansen Tomb", 0.8}, {"University Road", 2.2}, {"ITM University", 2.5}, {"Basoda Stand", 1.8}, {"ABV-IIITM", 2.0}}},
    {"Gwalior Bus Stand", {{"Gwalior Railway Station", 1.2}, {"Maharaj Bada", 0.7}, {"Phool Bagh", 0.8}, {"Jai Vilas Palace", 0.6}, {"Basoda Stand", 0.6}}},
    {"Tansen Tomb", {{"Gwalior Fort", 1.5}, {"Gwalior Railway Station", 1.0}, {"Hazira", 0.8}, {"Gwaltoli", 0.6}}},
    {"Gandhi Road", {{"Gwalior Railway Station", 1.0}, {"Padav Bus Stop", 0.9}, {"Lashkar", 1.0}, {"City Centre", 1.2}, {"Maharaj Bada", 0.9}, {"High Court", 0.6}}},
    {"Kampu", {{"City Centre", 1.8}, {"Thatipur", 1.5}, {"Roop Singh Stadium", 1.2}, {"Dabra Road", 1.0}, {"Janak Ganj", 1.5}, {"Cancer Hospital", 0.8}}},
    {"Cancer Hospital", {{"Kampu", 0.8}, {"Dabra Road", 1.5}}},
    {"Murar Cantt", {{"Morar", 0.8}, {"Gole Ka Mandir", 1.0}, {"Gwalior Airport", 8.0}}},
    {"Janak Ganj", {{"City Centre", 0.5}, {"Roop Singh Stadium", 0.6}, {"Lashkar", 1.8}, {"Kampu", 1.5}}},
    {"Jai Vilas Palace", {{"Maharaj Bada", 0.4}, {"Phool Bagh", 0.5}, {"Gwalior Bus Stand", 0.6}}},
    {"Dabra Road", {{"Lashkar", 2.5}, {"Kampu", 1.0}, {"Cancer Hospital", 1.5}}},
    {"Basoda Stand", {{"Maharaj Bada", 0.5}, {"Gwalior Bus Stand", 0.6}, {"University Road", 1.5}, {"Hazira", 1.8}}},
    {"Gwaltoli", {{"Gwalior Fort", 1.0}, {"Gwalior Railway Station", 0.7}, {"Tansen Tomb", 0.6}}}
};

string escapeJson(const string& s) {
    string out;
    for(char c : s) {
        if(c == '"') out += "\\\"";
        else if(c == '\\') out += "\\\\";
        else out += c;
    }
    return out;
}

int main(int argc, char* argv[]) {
    if (argc < 3) {
        cout << "{\"error\": \"Missing source and destination arguments\"}" << endl;
        return 1;
    }

    string source = argv[1];
    string dest = argv[2];

    if (graphOptions.find(source) == graphOptions.end() || graphOptions.find(dest) == graphOptions.end()) {
        cout << "{\"error\": \"Invalid source or destination node\"}" << endl;
        return 1;
    }

    unordered_map<string, double> dist;
    unordered_map<string, string> parent;
    for (auto& pair : graphOptions) dist[pair.first] = numeric_limits<double>::infinity();
    
    // Priority queue stores {distance, nodeName}
    priority_queue<pair<double, string>, vector<pair<double, string>>, greater<pair<double, string>>> pq;

    dist[source] = 0;
    pq.push({0, source});

    while (!pq.empty()) {
        double d = pq.top().first;
        string u = pq.top().second;
        pq.pop();

        if (d > dist[u]) continue;
        if (u == dest) break; // Found shortest path

        for (auto& edge : graphOptions[u]) {
            if (dist[u] + edge.weight < dist[edge.to]) {
                dist[edge.to] = dist[u] + edge.weight;
                parent[edge.to] = u;
                pq.push({dist[edge.to], edge.to});
            }
        }
    }

    if (dist[dest] == numeric_limits<double>::infinity()) {
        cout << "{\"error\": \"No path found\"}" << endl;
        return 0;
    }

    vector<string> path;
    string curr = dest;
    while (curr != source) {
        path.push_back(curr);
        curr = parent[curr];
    }
    path.push_back(source);
    reverse(path.begin(), path.end());

    srand(time(0));
    int t = rand() % 3;
    string traffic_levels[] = {"Light", "Moderate", "Heavy"};
    double multipliers[] = {1.0, 1.3, 1.8};
    string traffic_str = traffic_levels[t];
    double traffic_mult = multipliers[t];

    // Generate JSON output
    cout << "{";
    cout << "\"distance\": " << dist[dest] << ", ";
    cout << "\"traffic_level\": \"" << traffic_str << "\", ";
    cout << "\"traffic_multiplier\": " << traffic_mult << ", ";
    cout << "\"path_names\": [";
    for (size_t i = 0; i < path.size(); ++i) {
        cout << "\"" << escapeJson(path[i]) << "\"";
        if (i < path.size() - 1) cout << ", ";
    }
    cout << "], ";
    
    cout << "\"path_coords\": [";
    for (size_t i = 0; i < path.size(); ++i) {
        Point p = coords[path[i]];
        cout << "{\"lat\": " << p.lat << ", \"lng\": " << p.lng << "}";
        if (i < path.size() - 1) cout << ", ";
    }
    cout << "]";
    cout << "}" << endl;

    return 0;
}
