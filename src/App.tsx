
import { FiAlertCircle } from 'react-icons/fi';
import './App.css'
import {  AlertModal, Button, CustomSelect, List} from './components';
import { useState } from 'react';



const options = [ { label: "Opção A", value: "a" }, { label: "Opção B", value: "b" }, { label: "Opção C", value: 3 }, ];

function App() {
  const [selectedValue, setSelectedValue] = useState<string | number | null>(null);

  return (
 <>
 <CustomSelect
        options={options}
        value={selectedValue}
        onChange={(val) => {
          console.log("Selecionado:", val); // 👈 este log mostra o valor no momento do clique
          setSelectedValue(val);
        }}
        placeholder="Escolha uma opção"
      />

      {/* <div className="flex flex-col items-center justify-center h-screen gap-4">
        <Button onClick={() => setOpen(true)} variant="primary">
          Abrir modal
        </Button>

        {open && (
          <AlertModal
            icon={<FiAlertCircle size={64} color="#F44336" />}
            title="Deseja realmente excluir?"
            message="Essa ação não poderá ser desfeita."
            confirmText="Sim"
            cancelText="Cancelar"
            onConfirm={() => {
              alert("Confirmado!");
              setOpen(false);
            }}
            onCancel={() => {
              alert("Cancelado!");
              setOpen(false);
            }}
          />
        )}
      </div> */}
    </>
  );
}

export default App
