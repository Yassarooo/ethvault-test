const { ethers } = require("ethers");
const dETHAbi = require("../../lib/abis/dETH.json");

const provider = new ethers.providers.JsonRpcProvider(process.env.HOLESKY_RPC_URL);

// this address will be generated after deployment (or might be available in the project structure but I have not found it)
const dETHContractAddress = "0xDeployedContractAddress";

exports.getContractInfo = async (req, res) => {
  try {
    const contract = new ethers.Contract(dETHContractAddress, dETHAbi, provider);

    // read contract token name and total supply. Simple and don't need metamask or wallet connection.
    const name = await contract.name();
    const totalSupply = await contract.totalSupply();

    console.log(`Contract Name: ${name}`);
    console.log(`Total Supply: ${ethers.utils.formatEther(totalSupply)}`);

    res.json({ name, totalSupply: ethers.utils.formatEther(totalSupply) });
  } catch (error) {
    console.error("Error fetching contract info:", error);
    res.status(500).json({ error: "Failed to fetch contract info" });
  }
};
