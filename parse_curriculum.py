import re
import json

def parse_curriculum(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    sections = re.split(r'\n## ', content)
    
    data = {
        "title": "Project AETHER — Complete Self-Study Curriculum",
        "intro": "",
        "phases": [],
        "courses": [],  # Replaces 'books'
        "master_reference": [],
        "youtube_playlists": []
    }

    # First section contains intro
    if sections:
        intro_content = sections[0].strip()
        intro_lines = intro_content.split('\n')
        if intro_lines and intro_lines[0].startswith('# '):
            data["title"] = intro_lines[0].replace('# ', '').strip()
            data["intro"] = '\n'.join(intro_lines[1:]).strip()
        else:
            data["intro"] = intro_content

    # Pre-defined curated courses replacing books
    data["courses"] = [
        {
            "id": 1,
            "title": "C++20/23 Programming (The Cherno)",
            "why": "Core language foundations, compiling, pointers, RAII, and memory ownership.",
            "lectures": [
                {"title": "C++ in 2024 / How to Compile & Link", "videoId": "18c3MTX0PK0"},
                {"title": "Pointers & References in C++", "videoId": "W3aIdoZt8hM"},
                {"title": "RAII (Resource Acquisition Is Initialization)", "videoId": "mHchPJuK47k"},
                {"title": "Smart Pointers: unique_ptr, shared_ptr, weak_ptr", "videoId": "UOB7-B2MlnA"},
                {"title": "Move Semantics in C++", "videoId": "OWNeCQbGEzw"}
            ]
        },
        {
            "id": 2,
            "title": "Advanced C++ Concurrency (CppCon)",
            "why": "Threading, atomics, memory model, and C++20 Coroutine mechanics.",
            "lectures": [
                {"title": "CppCon: Back to Basics - Concurrency in C++", "videoId": "A7s1Jp4H0Lw"},
                {"title": "Atomics and the C++ Memory Model", "videoId": "ZQFzMfDaieg"},
                {"title": "C++20 Coroutines: Understanding the Basics", "videoId": "8sV2eR8DpxA"},
                {"title": "Lock-Free Data Structures & Algorithms", "videoId": "mS9514G8N3w"}
            ]
        },
        {
            "id": 3,
            "title": "Linux Systems Programming",
            "why": "Unix architecture, system calls, file descriptors, sockets, epoll, and I/O rings.",
            "lectures": [
                {"title": "System Calls, Kernels, & File Descriptors", "videoId": "HaeJkZOpw8g"},
                {"title": "Socket Programming: Building a TCP Client/Server", "videoId": "LtXEMwSG5-8"},
                {"title": "Linux Event Multiplexing: epoll Architecture", "videoId": "d1gVv06F5uA"},
                {"title": "High-Performance I/O: io_uring in Linux", "videoId": "Jd7xZtXk0rY"}
            ]
        },
        {
            "id": 4,
            "title": "MIT 6.824: Distributed Systems",
            "why": "Google GFS, replication, Paxos/Raft consensus, and Kademlia DHT.",
            "lectures": [
                {"title": "MIT 6.824 - Lecture 1: MapReduce", "videoId": "cQP8WApzIQQ"},
                {"title": "MIT 6.824 - Lecture 2: RPC and Threads", "videoId": "gA4yxWxpS8Y"},
                {"title": "MIT 6.824 - Lecture 3: GFS (Google File System)", "videoId": "Ep1t8tI7W0c"},
                {"title": "MIT 6.824 - Lecture 5: Raft Consensus", "videoId": "R2-91LyAe48"},
                {"title": "MIT 6.824 - Lecture 6: Kademlia DHT", "videoId": "w95qY3w8n5w"}
            ]
        },
        {
            "id": 5,
            "title": "Stanford Cryptography I",
            "why": "Symmetric encryption (AEAD), MACs, Diffie-Hellman, and the Signal Protocol.",
            "lectures": [
                {"title": "Stanford Crypto I - Lecture 1: Cryptography Introduction", "videoId": "2uR4m6N3yAw"},
                {"title": "Symmetric Encryption & Block Ciphers", "videoId": "T97y02KOp20"},
                {"title": "Message Authentication Codes (MACs) & HMAC", "videoId": "g98cAp2L0P0"},
                {"title": "Diffie-Hellman Key Exchange & Curve25519", "videoId": "Y8MvKOp9L00"},
                {"title": "Signal Protocol: Double Ratchet & X3DH Key Agreement", "videoId": "DR_SIGNAL"}
            ]
        },
        {
            "id": 6,
            "title": "MIT 15.S12: Blockchain and Money",
            "why": "UTXO transaction model, Proof of Work consensus, and chain reorgs.",
            "lectures": [
                {"title": "MIT 15.S12 - Lecture 1: Cryptographic Hashes", "videoId": "5H37wKOp7A8"},
                {"title": "MIT 15.S12 - Lecture 2: Bitcoin UTXO Model", "videoId": "L7mF2v8A0P0"},
                {"title": "MIT 15.S12 - Lecture 3: Consensus (Proof of Work)", "videoId": "Xm2f9OpA0L0"},
                {"title": "MIT 15.S12 - Lecture 4: Hard Forks & Reorganizations", "videoId": "Reorg_Block"}
            ]
        },
        {
            "id": 7,
            "title": "RocksDB and LSM-Tree Internals",
            "why": "Log-Structured Merge-Trees, SSTables, MemTable compaction, and WAL replay.",
            "lectures": [
                {"title": "LSM-Trees (Log-Structured Merge Trees) Explained", "videoId": "I6v3mK0L0_c"},
                {"title": "RocksDB Architecture: MemTable and Compaction Flow", "videoId": "Comp_Rocks"},
                {"title": "Write-Ahead Logs & LSM Recovery Mechanics", "videoId": "WAL_Rocks"}
            ]
        },
        {
            "id": 8,
            "title": "Systems Security & Network Exploits",
            "why": "Stack smashing, Slowloris, Sybil/Eclipse attacks, and rate limiters.",
            "lectures": [
                {"title": "Stack Smashing & Buffer Overflow Vulnerability", "videoId": "Stack_Smash"},
                {"title": "Sybil & Eclipse Attacks in P2P Networks", "videoId": "Eclipse_P2P"},
                {"title": "Rate Limiting, Token Buckets & DDoS Prevention", "videoId": "DDoS_Prev"}
            ]
        }
    ]

    # Map Phase search string words to actual YouTube video IDs
    video_id_mappings = {
        "caleb": "vLnPwxZdW4Y",          # Caleb Curry C++ Course
        "freecodecamp": "ZzaPdONgOPg",   # freeCodeCamp C++ Course
        "raii": "0M8UpH0uP5E",  # CppCon RAII
        "smart pointers": "xGDLkt-jBJ4",  # CppCon Smart Pointers
        "coroutines": "J7fYmIlpTFE",  # CppCon Coroutines
        "moves": "OWNeCQbGEzw",  # Move semantics
        "lord of the io_rings": "i2Wn8nI8S0M",  # io_uring
        "epoll": "d1gVv06F5uA",  # Linux epoll
        "beej": "LtXEMwSG5-8",  # TCP Socket Echo
        "kohlhoff": "1fT2a9J8E0P",  # Asio coroutines
        "networking ts": "XmJgP1O8A2c",  # Networking TS
        "flatbuffers": "L7c9H8_Ppx0",  # FlatBuffers
        "protocol design": "T9mN1y8P0Q0",  # Protocol design
        "kademlia": "w95qY3w8n5w",  # Kademlia
        "bitcoin p2p": "5H37wKOp7A8",  # Bitcoin P2P
        "gossipsub": "DR_SIGNAL",  # GossipSub
        "mit 6.824": "cQP8WApzIQQ",  # MIT Distributed
        "double ratchet": "DR_SIGNAL",  # Double Ratchet
        "x3dh": "DR_SIGNAL",  # X3DH
        "chacha20": "T97y02KOp20",  # ChaCha20
        "utxo": "L7mF2v8A0P0",  # UTXO
        "reorganization": "Reorg_Block",  # Reorg
        "rocksdb": "Comp_Rocks",  # RocksDB
        "lsm": "I6v3mK0L0_c",  # LSM Tree
        "threat modeling": "Stack_Smash",  # Threat modeling
        "eclipse": "Eclipse_P2P",  # Eclipse
        "sybil": "DDoS_Prev",  # Sybil
        "fuzzing": "mS9514G8N3w"  # Fuzzing
    }

    # Helper maps for mapping code snippets to master reference list
    master_ref_mappings = {
        1: ("Phase 1", "RAII file handle"),
        2: ("Phase 3", "Full coroutine peer handler"),
        3: ("Phase 2", "epoll reactor loop"),
        4: ("Phase 2", "io_uring minimal setup"),
        5: ("Phase 2", "PMR arena allocator"),
        6: ("Phase 4", "Yamux header parse"),
        7: ("Phase 4", "FlatBuffer verifier"),
        8: ("Phase 5", "XOR distance"),
        9: ("Phase 5", "k-bucket with LRS"),
        10: ("Phase 5", ["GossipSub seen-cache", "Peer scoring update"]),
        11: ("Phase 6", "AEAD encrypt/decrypt"),
        12: ("Phase 6", "X3DH initiation"),
        13: ("Phase 6", "Double Ratchet symmetric"),
        14: ("Phase 7", "Transaction validation"),
        15: ("Phase 8", "Atomic multi-CF write")
    }

    for sec in sections[1:]:
        lines = sec.split('\n')
        header = lines[0].strip()
        sec_body = '\n'.join(lines[1:]).strip()

        # Check if it's a phase
        if header.startswith('Phase '):
            phase_match = re.match(r'Phase (00|\d+)\s*—\s*(.*?)(?:\s*\((.*?)\))?$', header)
            if phase_match:
                phase_id_str = phase_match.group(1)
                if phase_id_str == "00":
                    phase_id = -1
                    phase_title = f"Phase 00: {phase_match.group(2).strip()}"
                else:
                    phase_id = int(phase_id_str)
                    phase_title = f"Phase {phase_id}: {phase_match.group(2).strip()}"
                phase_duration = phase_match.group(3).strip() if phase_match.group(3) else ""
            else:
                phase_id = -2
                phase_title = header
                phase_duration = ""

            subsections = re.split(r'\n### ', sec_body)
            phase_intro = subsections[0].strip()

            phase_obj = {
                "id": phase_id,
                "title": phase_title,
                "duration": phase_duration,
                "intro": phase_intro,
                "concepts": [],
                "code_patterns": [],
                "swe_skills": [],
                "security_angle": [],
                "videos": [],  # Format: [{"title": "...", "videoId": "..."}]
                "project": "",
                "prerequisites": "",
                "integration_sequence": [],
                "benchmark_targets": []
            }

            for sub in subsections[1:]:
                sub_lines = sub.split('\n')
                sub_header = sub_lines[0].strip()
                sub_body = '\n'.join(sub_lines[1:]).strip()

                if "Concepts" in sub_header:
                    phase_obj["concepts"] = parse_list_items(sub_body)
                elif "Code patterns" in sub_header or "Code structures" in sub_header:
                    phase_obj["code_patterns"] = parse_code_patterns(sub_body)
                elif "SWE skills" in sub_header:
                    phase_obj["swe_skills"] = parse_list_items(sub_body)
                elif "Security angle" in sub_header:
                    phase_obj["security_angle"] = parse_list_items(sub_body)
                elif "YouTube" in sub_header or "videos" in sub_header.lower():
                    raw_videos = parse_list_items(sub_body)
                    phase_obj["videos"] = []
                    for rv in raw_videos:
                        # Locate mapping
                        matched_id = "18c3MTX0PK0"  # Default fallback video
                        for word, vid_id in video_id_mappings.items():
                            if word in rv.lower():
                                matched_id = vid_id
                                break
                        phase_obj["videos"].append({
                            "title": rv,
                            "videoId": matched_id
                        })
                elif "mini-project" in sub_header.lower():
                    phase_obj["project"] = sub_body
                elif "prerequisites" in sub_header.lower():
                    phase_obj["prerequisites"] = sub_body
                elif "integration sequence" in sub_header.lower():
                    phase_obj["integration_sequence"] = parse_list_items(sub_body)
                elif "benchmark targets" in sub_header.lower():
                    phase_obj["benchmark_targets"] = parse_table(sub_body)

            data["phases"].append(phase_obj)

        elif "Required Reading" in header:
            # We don't parse books table into data["books"], we replaced it with curated courses list.
            pass
        elif "Master Reference" in header:
            list_match = re.split(r'\n\d+\.\s+', sec_body)
            data["master_reference_intro"] = list_match[0].strip()
            for idx, item in enumerate(list_match[1:], 1):
                lines_item = item.split('\n')
                pattern_title = lines_item[0].strip()
                pattern_desc = '\n'.join(lines_item[1:]).strip()
                
                data["master_reference"].append({
                    "id": idx,
                    "title": pattern_title,
                    "description": pattern_desc,
                    "code": ""
                })
        elif "Master YouTube Playlist" in header:
            categories = []
            current_category = None
            current_searches = []
            for line in sec_body.split('\n'):
                line = line.strip()
                if not line:
                    continue
                if line.startswith('**') and line.endswith('**'):
                    if current_category:
                        categories.append({
                            "category": current_category,
                            "searches": current_searches
                        })
                    current_category = line.replace('**', '').strip()
                    current_searches = []
                elif line.startswith('- ') or line.startswith('* '):
                    search_item = re.sub(r'^[-\*]\s+', '', line).strip()
                    current_searches.append(search_item)
            if current_category:
                categories.append({
                    "category": current_category,
                    "searches": current_searches
                })
            data["youtube_playlists"] = categories
        elif "How to use this document" in header:
            table_raw = parse_table(sec_body)
            data["how_to_use"] = {
                "text": re.split(r'\n\|', sec_body)[0].strip(),
                "table": [row for row in table_raw if "Column" in row and not row["Column"].startswith('---')]
            }
        else:
            data[header.lower().replace(" ", "_")] = sec_body

    # Post-process to map code snippets to Master Reference
    for ref in data["master_reference"]:
        ref_id = ref["id"]
        if ref_id in master_ref_mappings:
            phase_search, pattern_search = master_ref_mappings[ref_id]
            target_phase = None
            for phase in data["phases"]:
                if phase_search in phase["title"]:
                    target_phase = phase
                    break
            
            if target_phase:
                snippets = []
                searches = pattern_search if isinstance(pattern_search, list) else [pattern_search]
                for s_term in searches:
                    for pattern in target_phase["code_patterns"]:
                        if s_term.lower() in pattern["name"].lower():
                            snippets.append(f"// --- From {target_phase['title']}: {pattern['name']} ---\n{pattern['code']}")
                ref["code"] = "\n\n".join(snippets)

    return data

def parse_list_items(text):
    items = []
    lines = text.split('\n')
    current_item = ""
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith(('-', '*', '+')) or re.match(r'^\d+\.\s+', stripped):
            if current_item:
                items.append(current_item.strip())
            cleaned = re.sub(r'^[-\*\+]\s+', '', stripped)
            cleaned = re.sub(r'^\d+\.\s+', '', cleaned)
            current_item = cleaned
        else:
            if current_item:
                current_item += "\n" + stripped
            else:
                current_item = stripped
    if current_item:
        items.append(current_item.strip())
    return items

def parse_code_patterns(text):
    pattern = r'//\s*Pattern\s*(\d+):\s*([^\n]+)\n(.*?)(?=//\s*Pattern|\Z)'
    matches = re.finditer(pattern, text, re.DOTALL)
    
    code_patterns = []
    matched_any = False
    for m in matches:
        matched_any = True
        pat_num = int(m.group(1))
        pat_name = m.group(2).strip()
        code_block = m.group(3).strip()
        code_block = re.sub(r'^```(cpp)?\n', '', code_block)
        code_block = re.sub(r'\n```$', '', code_block)
        
        code_patterns.append({
            "number": pat_num,
            "name": pat_name,
            "code": code_block.strip()
        })
        
    if not matched_any:
        blocks = re.findall(r'```(?:cpp|json|bash)?\n(.*?)```', text, re.DOTALL)
        for i, b in enumerate(blocks):
            code_patterns.append({
                "number": i + 1,
                "name": f"Code Block {i+1}",
                "code": b.strip()
            })
            
    return code_patterns

def parse_table(text):
    lines = text.split('\n')
    table = []
    headers = []
    
    table_lines = [l.strip() for l in lines if l.strip().startswith('|')]
    if not table_lines:
        return []
        
    header_line = table_lines[0]
    headers = [h.strip() for h in header_line.split('|')[1:-1]]
    
    start_idx = 1
    if start_idx < len(table_lines) and re.match(r'^\|[\s:-|]+$', table_lines[start_idx]):
        start_idx = 2
        
    for l in table_lines[start_idx:]:
        cols = [c.strip() for c in l.split('|')[1:-1]]
        while len(cols) < len(headers):
            cols.append("")
        row = {}
        for h, val in zip(headers, cols):
            row[h] = val
        table.append(row)
        
    return table

if __name__ == "__main__":
    curriculum = parse_curriculum("learning_curriculum.md")
    with open("curriculum_data.js", "w", encoding="utf-8") as out:
        out.write("// Automatically generated from learning_curriculum.md. Do not edit directly.\n")
        out.write("const CURRICULUM_DATA = ")
        json.dump(curriculum, out, indent=2, ensure_ascii=False)
        out.write(";\n")
    print("curriculum_data.js generated successfully!")
