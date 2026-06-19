import { useEffect, useState } from "react";
import ReactFlow, {
  applyNodeChanges,
} from "reactflow";
import "reactflow/dist/style.css";
import TeamNode from "./TeamNode";

const nodeTypes = {
  team: TeamNode,
};

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [newTeamName, setNewTeamName] = useState("");
  const [selectedNode, setSelectedNode] =
  useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const teamsResponse = await fetch(
        "http://localhost:5000/api/teams"
      );

      const connectionsResponse = await fetch(
        "http://localhost:5000/api/connections"
      );

      const positionsResponse = await fetch(
        "http://localhost:5000/api/nodepositions"
      );

      const teams = await teamsResponse.json();

      const connections =
        await connectionsResponse.json();

      const positions =
        await positionsResponse.json();

      const positionMap = {};

      positions.forEach((position) => {
        positionMap[position.team_id] = {
          x: position.x,
          y: position.y,
        };
      });

      const defaultPositions = {
  14: { x: 1000, y: 250 }, // CIO/CISO

  1: { x: 800, y: 400 },   // Cloud Engineering
  2: { x: 1000, y: 400 },  // Infrastructure
  3: { x: 1200, y: 400 },  // Operational Technology

  9: { x: 700, y: 550 }, // IT Security
  7: { x: 950, y: 550 },  // End User Computing
  8: { x: 1200, y: 550 },  // PMO

  5: { x: 850, y: 700 },   // Customer Channels
  6: { x: 1250, y: 700 },  // Design Collective

  10: { x: 900, y: 850 }, // ITSM
  11: { x: 1100, y: 850 }, // SAP FICO
  12: { x: 1300, y: 850 }, // SAP SCM

  13: { x: 1050, y: 1000 }, // Desktop Support

  4: { x: 1450, y: 400 },  // Sales Systems
};

      const flowNodes = teams.map((team) => {
        let nodeStyle = {};

        if (team.name === "CIO/CISO") {
          nodeStyle = {
            background: "#1976d2",
            color: "white",
            width: 140,
            height: 80,
            borderRadius: "50%",
            border: "2px solid black",
          };
        } else {
          nodeStyle = {
            border: "2px solid black",
            borderRadius: "8px",
            padding: "10px",
          };
        }

 
        return {
          id: String(team.id),

          type: "team",

          
          
          position:
  positionMap[team.id] ||
  defaultPositions[team.id] || {
    x: 0,
    y: 0,
  },

          data: {
            label: team.name,
          },

          draggable: 
            team.name !== "CIO/CISO",

          connectable: true,

          style: nodeStyle,
        };
      });

      const flowEdges =
        connections.map((connection) => ({
          id: String(connection.id),

          source: String(
            connection.source_id
          ),

          target: String(
            connection.target_id
          ),
        }));

      setNodes(flowNodes);
      setEdges(flowEdges);
    } catch (error) {
      console.log(error);
    }
  }

  async function addTeam() {
    try {
      await fetch(
        "http://localhost:5000/api/teams",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            name: newTeamName,
          }),
        }
      );

      setNewTeamName("");

      loadData();
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteConnection(edge) {
  await fetch(
    `http://localhost:5000/api/connections/${edge.id}`,
    {
      method: "DELETE",
    }
  );

  loadData();
}

async function deleteSelectedTeam() {
  if (!selectedNode) {
    alert("Select a node first");
    return;
  }

  await deleteTeam(selectedNode.id);

  setSelectedNode(null);
}

  async function deleteTeam(id) {
    try {
      await fetch(
        `http://localhost:5000/api/teams/${id}`,
        {
          method: "DELETE",
        }
      );

      loadData();
    } catch (error) {
      console.log(error);
    }
  }

  async function saveNodePosition(node) {
    try {
      await fetch(
        "http://localhost:5000/api/nodepositions",
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            team_id: Number(node.id),
            x: node.position.x,
            y: node.position.y,
          }),
        }
      );
    } catch (error) {
      console.log(error);
    }
  }

  async function connectNodes(connection) {
  console.log("CONNECTING");
  console.log(connection);

  try {
    await fetch(
      "http://localhost:5000/api/connections",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_id: Number(connection.source),
          target_id: Number(connection.target),
        }),
      }
    );

    loadData();
  } catch (error) {
    console.log(error);
  }
}

  function onNodesChange(changes) {
  setNodes((currentNodes) =>
    applyNodeChanges(
      changes,
      currentNodes
    )
  );
}
  return (
    <div
      style={{
    position: "fixed",
    inset: 0,
    margin: 0,
    padding: 0,
  }}
    >
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          zIndex: 1000,
          background: "white",
          padding: "10px",
          border: "1px solid black",
        }}
      >
        <input
          value={newTeamName}
          onChange={(e) =>
            setNewTeamName(e.target.value)
          }
          placeholder="New Team"
        />

        <button
  onClick={deleteSelectedTeam}
  style={{
    marginLeft: "10px",
  }}
>
  Delete Team
</button>

        <button
          onClick={addTeam}
          style={{
            marginLeft: "10px",
          }}
        >
          Add Team
        </button>
      </div>

<ReactFlow
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "white",
  }}
panOnDrag={false}
zoomOnScroll={false}
zoomOnPinch={false}
nodeTypes={nodeTypes}
zoomOnDoubleClick={false}
  nodes={nodes}
  edges={edges}
  nodesDraggable={true}
  nodesConnectable={true}
  onNodesChange={onNodesChange}
  onConnect={connectNodes}
  onNodeClick={(event, node) =>
    setSelectedNode(node)
  }
  onEdgeDoubleClick={(event, edge) =>
    deleteConnection(edge)
  }
  onNodeDragStop={(event, node) =>
    saveNodePosition(node)
  }
></ReactFlow>

    </div>
  );
}